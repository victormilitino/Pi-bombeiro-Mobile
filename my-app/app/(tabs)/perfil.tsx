import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Animated,
  TextInput,
  Switch,
  Modal,
  TouchableWithoutFeedback,
  Image,
  Platform,
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5, Feather } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';

export default function ProfileScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingField, setEditingField] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [userLocation, setUserLocation] = useState<string>('São Paulo, SP');
  
  const scrollY = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Informações básicas do usuário
  const [userInfo, setUserInfo] = useState({
    nome: 'Fulano Bombeiro',
    email: 'fulano@bombeiros.gov.br',
    telefone: '(11) 98765-4321',
    localizacao: 'São Paulo, SP',
  });

  const stats = [
    { label: 'Atendimentos', value: '156', icon: 'fire', color: Colors.warning, trend: '+12%' },
    { label: 'Horas', value: '2,340h', icon: 'time', color: Colors.info, trend: '+8%' },
    { label: 'Avaliação', value: '4.8', icon: 'star', color: Colors.success, trend: '⭐' },
    { label: 'Treinamentos', value: '24', icon: 'school', color: Colors.primary, trend: '3 novos' },
  ];

  const quickActions = [
    { label: 'Meus Relatórios', icon: 'document-text-outline', color: Colors.primary },
    { label: 'Certificados', icon: 'ribbon-outline', color: Colors.success },
    { label: 'Equipamentos', icon: 'shield-checkmark-outline', color: Colors.warning },
    { label: 'Agenda', icon: 'calendar-outline', color: Colors.info },
  ];

  const settings = [
    { 
      icon: 'notifications-outline', 
      label: 'Notificações', 
      type: 'switch',
      value: notificationsEnabled,
      onValueChange: setNotificationsEnabled
    },
    { 
      icon: 'moon-outline', 
      label: 'Modo Escuro', 
      type: 'switch',
      value: darkModeEnabled,
      onValueChange: setDarkModeEnabled
    },
    { 
      icon: 'language-outline', 
      label: 'Idioma', 
      type: 'arrow',
      value: 'Português (BR)'
    },
    { 
      icon: 'lock-closed-outline', 
      label: 'Privacidade', 
      type: 'arrow'
    },
  ];

  const getCurrentLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        alert('Permissão para acessar a localização foi negada');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      
      // Converter coordenadas para endereço
      let geocode = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      if (geocode.length > 0) {
        const address = geocode[0];
        const locationString = `${address.city || ''}${address.region ? ', ' + address.region : ''}`;
        setUserInfo(prev => ({ ...prev, localizacao: locationString }));
      }
    } catch (error) {
      console.error('Erro ao obter localização:', error);
    }
  };

  const handleAvatarPress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    
    setModalVisible(true);
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      alert('Precisamos de permissão para acessar suas fotos!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
    
    setModalVisible(false);
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    
    if (status !== 'granted') {
      alert('Precisamos de permissão para acessar sua câmera!');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
    
    setModalVisible(false);
  };

  const handleEditField = (field: string, value: string) => {
    setEditingField(field);
    setEditValue(value);
  };

  const saveEdit = () => {
    if (editingField && editValue) {
      setUserInfo(prev => ({ ...prev, [editingField]: editValue }));
    }
    setEditingField(null);
    // Aqui você implementaria a lógica para salvar no backend
  };

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const headerTranslateY = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, -50],
    extrapolate: 'clamp',
  });

  const getFieldIcon = (field: string) => {
    switch (field) {
      case 'nome':
        return 'person-outline';
      case 'email':
        return 'mail-outline';
      case 'telefone':
        return 'call-outline';
      case 'localizacao':
        return 'location-outline';
      default:
        return 'information-circle-outline';
    }
  };

  const getFieldLabel = (field: string) => {
    switch (field) {
      case 'nome':
        return 'Nome Completo';
      case 'email':
        return 'E-mail';
      case 'telefone':
        return 'Telefone';
      case 'localizacao':
        return 'Localização';
      default:
        return field;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={[
        styles.header,
        {
          opacity: headerOpacity,
          transform: [{ translateY: headerTranslateY }],
        }
      ]}>
        <Text style={styles.headerTitle}>Perfil</Text>
        <TouchableOpacity style={styles.settingsButton}>
          <Ionicons name="settings-outline" size={24} color={Colors.foreground} />
        </TouchableOpacity>
      </Animated.View>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
      >
        {/* Seção do Perfil */}
        <View style={styles.profileSection}>
          <View style={styles.profileHeader}>
            <TouchableOpacity onPress={handleAvatarPress} activeOpacity={0.7}>
              <Animated.View style={[styles.avatarContainer, { transform: [{ scale: scaleAnim }] }]}>
                {profileImage ? (
                  <Image source={{ uri: profileImage }} style={styles.avatarImage} />
                ) : (
                  <View style={styles.avatarPlaceholder}>
                    <Text style={styles.avatarText}>FB</Text>
                  </View>
                )}
                <View style={styles.avatarEditBadge}>
                  <Ionicons name="camera" size={14} color={Colors.background} />
                </View>
              </Animated.View>
            </TouchableOpacity>
            
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{userInfo.nome}</Text>
              <View style={styles.roleBadge}>
                <Ionicons name="shield-checkmark-outline" size={14} color={Colors.background} />
                <Text style={styles.profileRole}>Capitão</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.editProfileButton}>
            <Ionicons name="create-outline" size={18} color={Colors.primary} />
            <Text style={styles.editProfileText}>Editar Perfil</Text>
          </TouchableOpacity>
        </View>

        {/* Seção de Informações Básicas */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Informações Básicas</Text>
          </View>
          
          <View style={styles.basicInfoCard}>
            {Object.entries(userInfo).map(([key, value]) => (
              <View key={key} style={styles.basicInfoRow}>
                <View style={styles.infoIconContainer}>
                  <Ionicons 
                    name={getFieldIcon(key) as any} 
                    size={20} 
                    color={Colors.primary} 
                  />
                </View>
                
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>{getFieldLabel(key)}</Text>
                  
                  {editingField === key ? (
                    <TextInput
                      style={styles.editInput}
                      value={editValue}
                      onChangeText={setEditValue}
                      autoFocus
                      onBlur={saveEdit}
                      onSubmitEditing={saveEdit}
                      keyboardType={
                        key === 'email' ? 'email-address' :
                        key === 'telefone' ? 'phone-pad' :
                        'default'
                      }
                    />
                  ) : (
                    <TouchableOpacity 
                      style={styles.infoValueContainer}
                      onPress={() => handleEditField(key, value)}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.infoValue} numberOfLines={1}>
                        {key === 'telefone' && !value.includes('(') ? 
                          `(${value.substring(0,2)}) ${value.substring(2,7)}-${value.substring(7)}` : 
                          value}
                      </Text>
                      {key === 'localizacao' ? (
                        <TouchableOpacity 
                          onPress={getCurrentLocation}
                          style={styles.locationButton}
                        >
                          <Ionicons name="navigate" size={16} color={Colors.primary} />
                        </TouchableOpacity>
                      ) : (
                        <Ionicons name="create-outline" size={16} color={Colors.muted} />
                      )}
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Cards de Estatísticas */}
        <View style={styles.statsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Estatísticas</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>Ver detalhes →</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <TouchableOpacity key={index} style={styles.statCard}>
                <View style={[styles.statIconContainer, { backgroundColor: stat.color + '20' }]}>
                  <Ionicons name={stat.icon as any} size={20} color={stat.color} />
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
                <Text style={[styles.statTrend, { color: stat.color }]}>{stat.trend}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Ações Rápidas */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ações Rápidas</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity key={index} style={styles.quickActionCard}>
                <View style={[styles.quickActionIcon, { backgroundColor: action.color + '20' }]}>
                  <Ionicons name={action.icon as any} size={24} color={action.color} />
                </View>
                <Text style={styles.quickActionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Configurações */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Configurações</Text>
          <View style={styles.settingsCard}>
            {settings.map((setting, index) => (
              <View key={index} style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <View style={styles.settingIconContainer}>
                    <Ionicons name={setting.icon as any} size={20} color={Colors.foreground} />
                  </View>
                  <Text style={styles.settingLabel}>{setting.label}</Text>
                </View>
                
                <View style={styles.settingRight}>
                  {setting.type === 'switch' && setting.value !== undefined && setting.onValueChange ? (
                    <Switch
                      value={setting.value}
                      onValueChange={setting.onValueChange}
                      trackColor={{ false: Colors.border, true: Colors.primary }}
                      thumbColor={Colors.background}
                    />
                  ) : setting.type === 'arrow' ? (
                    <>
                      {setting.value && <Text style={styles.settingValue}>{setting.value}</Text>}
                      <Ionicons name="chevron-forward" size={20} color={Colors.muted} />
                    </>
                  ) : null}
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Botões de Ação */}
        <View style={styles.actionsSection}>
          <TouchableOpacity style={styles.shareButton}>
            <Ionicons name="share-social-outline" size={20} color={Colors.foreground} />
            <Text style={styles.shareButtonText}>Compartilhar Perfil</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.logoutButton}>
            <Ionicons name="log-out-outline" size={20} color={Colors.warning} />
            <Text style={styles.logoutButtonText}>Sair da Conta</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Modal para Alterar Foto */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalContent}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Alterar Foto do Perfil</Text>
                  <TouchableOpacity onPress={() => setModalVisible(false)}>
                    <Ionicons name="close" size={24} color={Colors.foreground} />
                  </TouchableOpacity>
                </View>
                
                <TouchableOpacity style={styles.modalOption} onPress={pickImage}>
                  <Ionicons name="images-outline" size={24} color={Colors.primary} />
                  <Text style={styles.modalOptionText}>Escolher da Galeria</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.modalOption} onPress={takePhoto}>
                  <Ionicons name="camera-outline" size={24} color={Colors.primary} />
                  <Text style={styles.modalOptionText}>Tirar Foto</Text>
                </TouchableOpacity>
                
                {profileImage && (
                  <TouchableOpacity 
                    style={[styles.modalOption, styles.modalOptionDanger]}
                    onPress={() => {
                      setProfileImage(null);
                      setModalVisible(false);
                    }}
                  >
                    <Ionicons name="trash-outline" size={24} color={Colors.warning} />
                    <Text style={[styles.modalOptionText, styles.modalOptionTextDanger]}>
                      Remover Foto
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundLight,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 16,
    backgroundColor: Colors.background,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.foreground,
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 120 : 100,
  },
  profileSection: {
    backgroundColor: Colors.background,
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 20,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.background,
  },
  avatarEditBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.background,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.foreground,
    marginBottom: 6,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  profileRole: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.background,
    marginLeft: 4,
  },
  editProfileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary + '10',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.primary + '30',
  },
  editProfileText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
    marginLeft: 8,
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.foreground,
  },
  seeAllText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
  },
  basicInfoCard: {
    backgroundColor: Colors.background,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  basicInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  infoIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: Colors.muted,
    marginBottom: 4,
  },
  infoValueContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoValue: {
    fontSize: 16,
    color: Colors.foreground,
    flex: 1,
    marginRight: 8,
  },
  locationButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
  },
  editInput: {
    fontSize: 16,
    color: Colors.foreground,
    backgroundColor: Colors.secondary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statsSection: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: Colors.background,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.foreground,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.muted,
    marginBottom: 4,
  },
  statTrend: {
    fontSize: 11,
    fontWeight: '600',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: '48%',
    backgroundColor: Colors.background,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  quickActionLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.foreground,
    textAlign: 'center',
  },
  settingsCard: {
    backgroundColor: Colors.background,
    borderRadius: 16,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIconContainer: {
    width: 32,
    alignItems: 'center',
    marginRight: 12,
  },
  settingLabel: {
    fontSize: 16,
    color: Colors.foreground,
    flex: 1,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingValue: {
    fontSize: 14,
    color: Colors.muted,
    marginRight: 8,
  },
  actionsSection: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 40,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.secondary,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  shareButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.foreground,
    marginLeft: 10,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.warning + '10',
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.warning + '30',
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.warning,
    marginLeft: 10,
  },
  bottomSpacer: {
    height: 40,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.foreground,
  },
  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 18,
  },
  modalOptionText: {
    fontSize: 16,
    color: Colors.foreground,
    marginLeft: 16,
  },
  modalOptionDanger: {
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  modalOptionTextDanger: {
    color: Colors.warning,
  },
});