import React, { useEffect, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  Animated,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { useNavigation, useRoute } from '@react-navigation/native';

const { width } = Dimensions.get('window');
const TAB_WIDTH = width / 4;

const tabs = [
  { 
    id: 'inicio', 
    label: 'Início', 
    icon: 'home-outline',
    activeIcon: 'home',
    route: 'Home'
  },
  { 
    id: 'relatorio', 
    label: 'Relatório', 
    icon: 'document-text-outline',
    activeIcon: 'document-text',
    route: 'Relatorio'
  },
  { 
    id: 'ocorrencias', 
    label: 'Ocorrências', 
    icon: 'warning-outline',
    activeIcon: 'warning',
    route: 'Ocorrencias'
  },
  { 
    id: 'perfil', 
    label: 'Perfil', 
    icon: 'person-outline',
    activeIcon: 'person',
    route: 'Perfil'
  },
];

export function TabBar() {
  const navigation = useNavigation();
  const route = useRoute();
  const animatedValues = tabs.map(() => useRef(new Animated.Value(0)).current);
  const indicatorPosition = useRef(new Animated.Value(0)).current;

  const getActiveIndex = () => {
    const currentRoute = route.name;
    return tabs.findIndex(tab => tab.route === currentRoute);
  };

  useEffect(() => {
    const activeIndex = getActiveIndex();
    if (activeIndex >= 0) {
      // Animar indicador
      Animated.spring(indicatorPosition, {
        toValue: activeIndex * TAB_WIDTH,
        useNativeDriver: true,
        tension: 150,
        friction: 20,
      }).start();

      // Animar ícones
      tabs.forEach((_, index) => {
        Animated.spring(animatedValues[index], {
          toValue: index === activeIndex ? 1 : 0,
          useNativeDriver: true,
          tension: 150,
          friction: 20,
        }).start();
      });
    }
  }, [route.name]);

  const handlePress = (index: number, tabRoute: string) => {
    // Feedback tátil e navegação
    navigation.navigate(tabRoute as never);
  };

  const renderTabIcon = (tab: typeof tabs[0], index: number) => {
    const scale = animatedValues[index].interpolate({
      inputRange: [0, 1],
      outputRange: [1, 1.1],
    });

    const translateY = animatedValues[index].interpolate({
      inputRange: [0, 1],
      outputRange: [0, -6],
    });

    const opacity = animatedValues[index].interpolate({
      inputRange: [0, 1],
      outputRange: [1, 0],
    });

    const activeOpacity = animatedValues[index].interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
    });

    const isActive = getActiveIndex() === index;

    return (
      <TouchableOpacity
        key={tab.id}
        style={styles.tabButton}
        onPress={() => handlePress(index, tab.route)}
        activeOpacity={0.7}
      >
        <View style={styles.iconContainer}>
          {/* Ícone inativo */}
          <Animated.View style={[
            styles.iconWrapper,
            { opacity, transform: [{ scale }] }
          ]}>
            <Ionicons 
              name={tab.icon as any} 
              size={24} 
              color={isActive ? Colors.primary : Colors.muted}
            />
          </Animated.View>

          {/* Ícone ativo */}
          <Animated.View style={[
            styles.iconWrapper,
            styles.activeIcon,
            { 
              opacity: activeOpacity,
              transform: [{ scale }, { translateY }]
            }
          ]}>
            <Ionicons 
              name={tab.activeIcon as any} 
              size={24} 
              color={Colors.primary}
            />
          </Animated.View>
        </View>

        {/* Label */}
        <Animated.Text 
          style={[
            styles.label,
            { 
              color: isActive ? Colors.primary : Colors.muted,
              fontWeight: isActive ? '600' : '400'
            }
          ]}
        >
          {tab.label}
        </Animated.Text>

        {/* Indicador de notificação */}
        {tab.id === 'ocorrencias' && (
          <View style={styles.notificationBadge}>
            <Text style={styles.notificationText}>3</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Indicador flutuante */}
      <Animated.View 
        style={[
          styles.indicator,
          {
            transform: [{ translateX: indicatorPosition }]
          }
        ]}
      />
      
      {/* Bolha de fundo */}
      <View style={styles.backgroundBlur} />
      
      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {tabs.map((tab, index) => renderTabIcon(tab, index))}
      </View>

      {/* Linha superior sutil */}
      <View style={styles.topLine} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: 'transparent',
    zIndex: 100,
  },
  backgroundBlur: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 20,
  },
  tabsContainer: {
    flexDirection: 'row',
    height: '100%',
    paddingBottom: 20,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  iconContainer: {
    position: 'relative',
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  iconWrapper: {
    position: 'absolute',
  },
  activeIcon: {
    shadowColor: Colors.primary,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  label: {
    fontSize: 11,
    fontWeight: '400',
    letterSpacing: 0.3,
  },
  indicator: {
    position: 'absolute',
    top: 8,
    width: TAB_WIDTH,
    height: 3,
    backgroundColor: Colors.primary,
    borderRadius: 1.5,
    marginHorizontal: 20,
  },
  topLine: {
    position: 'absolute',
    top: 0,
    left: 20,
    right: 20,
    height: 1,
    backgroundColor: Colors.border + '50',
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: '50%',
    marginRight: -30,
    backgroundColor: Colors.warning,
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.background,
    shadowColor: Colors.warning,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  notificationText: {
    color: Colors.background,
    fontSize: 10,
    fontWeight: 'bold',
  },
});

// Versão alternativa com efeito de blur (iOS)
export function TabBarBlur() {
  const navigation = useNavigation();
  const route = useRoute();
  const animatedValues = tabs.map(() => useRef(new Animated.Value(0)).current);

  const getActiveIndex = () => {
    const currentRoute = route.name;
    return tabs.findIndex(tab => tab.route === currentRoute);
  };

  useEffect(() => {
    const activeIndex = getActiveIndex();
    tabs.forEach((_, index) => {
      Animated.spring(animatedValues[index], {
        toValue: index === activeIndex ? 1 : 0,
        useNativeDriver: true,
        tension: 150,
        friction: 20,
      }).start();
    });
  }, [route.name]);

  const renderTab = (tab: typeof tabs[0], index: number) => {
    const scale = animatedValues[index].interpolate({
      inputRange: [0, 1],
      outputRange: [1, 1.15],
    });

    const isActive = getActiveIndex() === index;

    return (
      <TouchableOpacity
        key={tab.id}
        style={stylesBlur.tab}
        onPress={() => navigation.navigate(tab.route as never)}
        activeOpacity={0.7}
      >
        <Animated.View style={[
          stylesBlur.iconContainer,
          { transform: [{ scale }] }
        ]}>
          <View style={[
            stylesBlur.iconBackground,
            isActive && stylesBlur.iconBackgroundActive
          ]}>
            <Ionicons 
              name={isActive ? tab.activeIcon as any : tab.icon as any} 
              size={22} 
              color={isActive ? Colors.primary : Colors.muted}
            />
          </View>
        </Animated.View>
        <Text style={[
          stylesBlur.label,
          isActive && stylesBlur.labelActive
        ]}>
          {tab.label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={stylesBlur.container}>
      <View style={stylesBlur.tabs}>
        {tabs.map((tab, index) => renderTab(tab, index))}
      </View>
    </View>
  );
}

const stylesBlur = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: Colors.background + 'EE',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
  tabs: {
    flexDirection: 'row',
    flex: 1,
    paddingHorizontal: 4,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginBottom: 6,
  },
  iconBackground: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  iconBackgroundActive: {
    backgroundColor: Colors.primary + '15',
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
    color: Colors.muted,
    letterSpacing: 0.2,
  },
  labelActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
});

// Versão mínima e elegante
export function TabBarMinimal() {
  const navigation = useNavigation();
  const route = useRoute();

  const getActiveIndex = () => {
    const currentRoute = route.name;
    return tabs.findIndex(tab => tab.route === currentRoute);
  };

  const activeIndex = getActiveIndex();

  return (
    <View style={stylesMinimal.container}>
      <View style={stylesMinimal.tabs}>
        {tabs.map((tab, index) => {
          const isActive = index === activeIndex;
          
          return (
            <TouchableOpacity
              key={tab.id}
              style={stylesMinimal.tab}
              onPress={() => navigation.navigate(tab.route as never)}
              activeOpacity={0.7}
            >
              <View style={[
                stylesMinimal.iconWrapper,
                isActive && stylesMinimal.iconWrapperActive
              ]}>
                <Ionicons 
                  name={isActive ? tab.activeIcon as any : tab.icon as any} 
                  size={22} 
                  color={isActive ? Colors.primary : Colors.muted}
                />
              </View>
              <Text style={[
                stylesMinimal.label,
                isActive && stylesMinimal.labelActive
              ]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const stylesMinimal = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  tabs: {
    flexDirection: 'row',
    flex: 1,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    marginBottom: 4,
  },
  iconWrapperActive: {
    transform: [{ scale: 1.1 }],
  },
  label: {
    fontSize: 10,
    color: Colors.muted,
    fontWeight: '500',
  },
  labelActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
});