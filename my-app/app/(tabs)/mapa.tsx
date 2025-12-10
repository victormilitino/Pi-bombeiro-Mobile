import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Modal,
  Dimensions,
  Animated,
  Alert,
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE, Region } from 'react-native-maps';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import * as Location from 'expo-location';

const { width, height } = Dimensions.get('window');

export default function MapScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [userLocation, setUserLocation] = useState<Region | null>(null);
  const [selectedOccurrence, setSelectedOccurrence] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [mapType, setMapType] = useState<'standard' | 'satellite' | 'hybrid'>('standard');
  const [filter, setFilter] = useState('all');
  const mapRef = useRef<MapView>(null);
  const slideAnim = useRef(new Animated.Value(height)).current;

  const occurrences = [
    {
      id: '1',
      type: 'fire',
      title: 'Incêndio em área residencial',
      status: 'analyzing',
      timeAgo: 'há 15 min',
      address: 'Rua das Flores, 123',
      priority: 'high',
      assignedTo: 'Equipe Alpha',
      lat: -23.5505,
      lng: -46.6333,
    },
    {
      id: '2',
      type: 'accident',
      title: 'Acidente de trânsito na Av. Principal',
      status: 'new',
      timeAgo: 'há 30 min',
      address: 'Av. Principal, 456',
      priority: 'medium',
      assignedTo: 'Equipe Beta',
      lat: -23.5515,
      lng: -46.6343,
    },
    {
      id: '3',
      type: 'flood',
      title: 'Alagamento na Rua das Flores',
      status: 'resolved',
      timeAgo: 'há 2 horas',
      address: 'Rua das Águas, 789',
      priority: 'low',
      assignedTo: 'Equipe Gama',
      lat: -23.5525,
      lng: -46.6353,
    },
    {
      id: '4',
      type: 'rescue',
      title: 'Resgate em edifício',
      status: 'in-progress',
      timeAgo: 'há 45 min',
      address: 'Av. Central, 101',
      priority: 'high',
      assignedTo: 'Equipe Delta',
      lat: -23.5495,
      lng: -46.6323,
    },
    {
      id: '5',
      type: 'gas',
      title: 'Vazamento de gás',
      status: 'analyzing',
      timeAgo: 'há 1 hora',
      address: 'Rua do Gás, 202',
      priority: 'high',
      assignedTo: 'Equipe Épsilon',
      lat: -23.5535,
      lng: -46.6363,
    },
  ];

  useEffect(() => {
    getUserLocation();
  }, []);

  const getUserLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permissão negada', 'Precisamos da sua localização para mostrar o mapa');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      const region = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      };
      
      setUserLocation(region);
      
      if (mapRef.current) {
        mapRef.current.animateToRegion(region, 1000);
      }
    } catch (error) {
      console.error('Erro ao obter localização:', error);
    }
  };

  const handleOccurrencePress = (occurrence: any) => {
    setSelectedOccurrence(occurrence);
    
    // Animar mapa para a ocorrência
    if (mapRef.current) {
      const region = {
        latitude: occurrence.lat,
        longitude: occurrence.lng,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
      };
      mapRef.current.animateToRegion(region, 1000);
    }

    // Mostrar modal com detalhes
    Animated.spring(slideAnim, {
      toValue: 0,
      useNativeDriver: true,
      tension: 50,
      friction: 7,
    }).start();
  };

  const closeModal = () => {
    Animated.spring(slideAnim, {
      toValue: height,
      useNativeDriver: true,
      tension: 50,
      friction: 7,
    }).start(() => {
      setSelectedOccurrence(null);
    });
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'fire':
        return { icon: 'fire', color: Colors.warning, label: 'Incêndio' };
      case 'accident':
        return { icon: 'car-crash', color: Colors.warning, label: 'Acidente' };
      case 'flood':
        return { icon: 'water', color: Colors.info, label: 'Alagamento' };
      case 'rescue':
        return { icon: 'first-aid', color: Colors.success, label: 'Resgate' };
      case 'gas':
        return { icon: 'gas-cylinder', color: Colors.warning, label: 'Vazamento' };
      default:
        return { icon: 'alert-circle', color: Colors.muted, label: 'Outro' };
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new':
        return Colors.primary;
      case 'analyzing':
        return Colors.warning;
      case 'in-progress':
        return Colors.info;
      case 'resolved':
        return Colors.success;
      default:
        return Colors.muted;
    }
  };

  const filteredOccurrences = occurrences.filter(occ => {
    if (filter !== 'all' && occ.type !== filter) return false;
    if (searchQuery) {
      return occ.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
             occ.address.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  const handleZoomIn = () => {
    if (mapRef.current && userLocation) {
      const region = {
        ...userLocation,
        latitudeDelta: userLocation.latitudeDelta / 2,
        longitudeDelta: userLocation.longitudeDelta / 2,
      };
      mapRef.current.animateToRegion(region, 500);
    }
  };

  const handleZoomOut = () => {
    if (mapRef.current && userLocation) {
      const region = {
        ...userLocation,
        latitudeDelta: userLocation.latitudeDelta * 2,
        longitudeDelta: userLocation.longitudeDelta * 2,
      };
      mapRef.current.animateToRegion(region, 500);
    }
  };

  const filters = [
    { id: 'all', label: 'Todas', icon: 'layers' },
    { id: 'fire', label: 'Incêndio', icon: 'fire' },
    { id: 'accident', label: 'Acidente', icon: 'car-crash' },
    { id: 'flood', label: 'Alagamento', icon: 'water' },
    { id: 'rescue', label: 'Resgate', icon: 'first-aid' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.title}>Mapa de Ocorrências</Text>
            <Text style={styles.subtitle}>
              {filteredOccurrences.length} ocorrência{filteredOccurrences.length !== 1 ? 's' : ''} no mapa
            </Text>
          </View>
          <TouchableOpacity style={styles.userButton}>
            <Ionicons name="person-circle" size={36} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={Colors.muted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar por localização, tipo..."
            placeholderTextColor={Colors.muted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color={Colors.muted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Map Container */}
      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          style={styles.map}
          provider={PROVIDER_GOOGLE}
          initialRegion={userLocation || {
            latitude: -23.5505,
            longitude: -46.6333,
            latitudeDelta: 0.1,
            longitudeDelta: 0.1,
          }}
          showsUserLocation={true}
          showsMyLocationButton={false}
          mapType={mapType}
        >
          {filteredOccurrences.map((occurrence) => {
            const typeInfo = getTypeIcon(occurrence.type);
            return (
              <Marker
                key={occurrence.id}
                coordinate={{
                  latitude: occurrence.lat,
                  longitude: occurrence.lng,
                }}
                onPress={() => handleOccurrencePress(occurrence)}
              >
                <View style={styles.markerContainer}>
                  <View style={[
                    styles.markerIcon,
                    { backgroundColor: typeInfo.color }
                  ]}>
                    <FontAwesome5 
                      name={typeInfo.icon} 
                      size={14} 
                      color={Colors.background} 
                    />
                  </View>
                  <View style={[
                    styles.markerPulse,
                    { borderColor: typeInfo.color }
                  ]} />
                </View>
              </Marker>
            );
          })}
        </MapView>

        {/* Map Controls */}
        <View style={styles.mapControls}>
          <TouchableOpacity style={styles.mapControlButton} onPress={getUserLocation}>
            <Ionicons name="locate" size={22} color={Colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.mapControlButton} onPress={handleZoomIn}>
            <Ionicons name="add" size={22} color={Colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.mapControlButton} onPress={handleZoomOut}>
            <Ionicons name="remove" size={22} color={Colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.mapControlButton} 
            onPress={() => setMapType(
              mapType === 'standard' ? 'satellite' : 
              mapType === 'satellite' ? 'hybrid' : 'standard'
            )}
          >
            <Ionicons 
              name={mapType === 'satellite' ? 'map' : 'globe'} 
              size={22} 
              color={Colors.primary} 
            />
          </TouchableOpacity>
        </View>

        {/* Quick Filters */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filtersContainer}
          contentContainerStyle={styles.filtersContent}
        >
          {filters.map((filterItem) => (
            <TouchableOpacity
              key={filterItem.id}
              style={[
                styles.filterButton,
                filter === filterItem.id && styles.filterButtonActive,
              ]}
              onPress={() => setFilter(filterItem.id)}
            >
              <FontAwesome5 
                name={filterItem.icon} 
                size={14} 
                color={filter === filterItem.id ? Colors.background : Colors.foreground} 
              />
              <Text style={[
                styles.filterText,
                filter === filterItem.id && styles.filterTextActive,
              ]}>
                {filterItem.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Occurrence List */}
      <View style={styles.listContainer}>
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Ocorrências Próximas</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>Ver todas →</Text>
          </TouchableOpacity>
        </View>
        
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.cardsContainer}
          contentContainerStyle={styles.cardsContent}
        >
          {filteredOccurrences.map((occurrence) => {
            const typeInfo = getTypeIcon(occurrence.type);
            const statusColor = getStatusColor(occurrence.status);
            
            return (
              <TouchableOpacity
                key={occurrence.id}
                style={styles.occurrenceCard}
                onPress={() => handleOccurrencePress(occurrence)}
                activeOpacity={0.7}
              >
                <View style={styles.cardHeader}>
                  <View style={styles.typeContainer}>
                    <View style={[
                      styles.typeIcon,
                      { backgroundColor: typeInfo.color + '20' }
                    ]}>
                      <FontAwesome5 
                        name={typeInfo.icon} 
                        size={14} 
                        color={typeInfo.color} 
                      />
                    </View>
                    <Text style={styles.typeLabel}>{typeInfo.label}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: statusColor + '20' }]}>
                    <Text style={[styles.statusText, { color: statusColor }]}>
                      {occurrence.status === 'new' ? 'Novo' :
                       occurrence.status === 'analyzing' ? 'Em análise' :
                       occurrence.status === 'in-progress' ? 'Em andamento' : 'Resolvido'}
                    </Text>
                  </View>
                </View>
                
                <Text style={styles.cardTitle} numberOfLines={2}>
                  {occurrence.title}
                </Text>
                
                <View style={styles.cardDetails}>
                  <View style={styles.detailRow}>
                    <Ionicons name="location-outline" size={14} color={Colors.muted} />
                    <Text style={styles.detailText} numberOfLines={1}>
                      {occurrence.address}
                    </Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Ionicons name="time-outline" size={14} color={Colors.muted} />
                    <Text style={styles.detailText}>{occurrence.timeAgo}</Text>
                  </View>
                </View>
                
                <View style={styles.cardFooter}>
                  <View style={styles.priorityContainer}>
                    <View style={[
                      styles.priorityDot,
                      { 
                        backgroundColor: 
                          occurrence.priority === 'high' ? Colors.warning :
                          occurrence.priority === 'medium' ? Colors.warning : Colors.success
                      }
                    ]} />
                    <Text style={styles.priorityText}>
                      {occurrence.priority === 'high' ? 'Alta' :
                       occurrence.priority === 'medium' ? 'Média' : 'Baixa'}
                    </Text>
                  </View>
                  <TouchableOpacity style={styles.viewButton}>
                    <Text style={styles.viewButtonText}>Ver no mapa</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Detail Modal */}
      {selectedOccurrence && (
        <Animated.View 
          style={[
            styles.detailModal,
            { transform: [{ translateY: slideAnim }] }
          ]}
        >
          <View style={styles.modalHandle} />
          
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.modalTypeContainer}>
                <View style={[
                  styles.modalTypeIcon,
                  { backgroundColor: getTypeIcon(selectedOccurrence.type).color }
                ]}>
                  <FontAwesome5 
                    name={getTypeIcon(selectedOccurrence.type).icon} 
                    size={20} 
                    color={Colors.background} 
                  />
                </View>
                <Text style={styles.modalTypeLabel}>
                  {getTypeIcon(selectedOccurrence.type).label}
                </Text>
              </View>
              
              <TouchableOpacity style={styles.closeButton} onPress={closeModal}>
                <Ionicons name="close" size={24} color={Colors.foreground} />
              </TouchableOpacity>
            </View>
            
            <Text style={styles.modalTitle}>{selectedOccurrence.title}</Text>
            
            <View style={styles.modalInfoGrid}>
              <View style={styles.infoItem}>
                <Ionicons name="location-outline" size={18} color={Colors.muted} />
                <View>
                  <Text style={styles.infoLabel}>Localização</Text>
                  <Text style={styles.infoValue}>{selectedOccurrence.address}</Text>
                </View>
              </View>
              
              <View style={styles.infoItem}>
                <Ionicons name="time-outline" size={18} color={Colors.muted} />
                <View>
                  <Text style={styles.infoLabel}>Tempo</Text>
                  <Text style={styles.infoValue}>{selectedOccurrence.timeAgo}</Text>
                </View>
              </View>
              
              <View style={styles.infoItem}>
                <Ionicons name="people-outline" size={18} color={Colors.muted} />
                <View>
                  <Text style={styles.infoLabel}>Equipe</Text>
                  <Text style={styles.infoValue}>{selectedOccurrence.assignedTo}</Text>
                </View>
              </View>
              
              <View style={styles.infoItem}>
                <Ionicons name="alert-circle-outline" size={18} color={Colors.muted} />
                <View>
                  <Text style={styles.infoLabel}>Prioridade</Text>
                  <Text style={[
                    styles.infoValue,
                    { 
                      color: 
                        selectedOccurrence.priority === 'high' ? Colors.warning :
                        selectedOccurrence.priority === 'medium' ? Colors.warning : Colors.success
                    }
                  ]}>
                    {selectedOccurrence.priority === 'high' ? 'Alta' :
                     selectedOccurrence.priority === 'medium' ? 'Média' : 'Baixa'}
                  </Text>
                </View>
              </View>
            </View>
            
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="navigate" size={20} color={Colors.background} />
                <Text style={styles.actionButtonText}>Navegar até</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.actionButton, styles.secondaryAction]}>
                <Ionicons name="call" size={20} color={Colors.primary} />
                <Text style={[styles.actionButtonText, styles.secondaryActionText]}>
                  Contatar equipe
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundLight,
  },
  header: {
    backgroundColor: Colors.background,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.foreground,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.muted,
    marginTop: 4,
  },
  userButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.secondary,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.foreground,
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  mapControls: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: Colors.background,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  mapControlButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  filtersContainer: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
  },
  filtersContent: {
    gap: 8,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background + 'CC',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  filterButtonActive: {
    backgroundColor: Colors.primary,
  },
  filterText: {
    fontSize: 14,
    color: Colors.foreground,
    fontWeight: '500',
  },
  filterTextActive: {
    color: Colors.background,
    fontWeight: '600',
  },
  markerContainer: {
    alignItems: 'center',
  },
  markerIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  markerPulse: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    opacity: 0.5,
  },
  listContainer: {
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingVertical: 20,
    maxHeight: 220,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.foreground,
  },
  seeAllText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
  },
  cardsContainer: {
    flex: 1,
  },
  cardsContent: {
    paddingHorizontal: 20,
    gap: 12,
  },
  occurrenceCard: {
    width: 280,
    backgroundColor: Colors.backgroundLight,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  typeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  typeIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  typeLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.foreground,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.foreground,
    marginBottom: 12,
  },
  cardDetails: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  detailText: {
    fontSize: 13,
    color: Colors.foregroundLight,
    flex: 1,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priorityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  priorityText: {
    fontSize: 12,
    color: Colors.muted,
  },
  viewButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  viewButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.background,
  },
  detailModal: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 20,
    maxHeight: height * 0.7,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 4,
  },
  modalContent: {
    padding: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  modalTypeIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalTypeLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.foreground,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.foreground,
    marginBottom: 24,
  },
  modalInfoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
    marginBottom: 32,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    width: '45%',
  },
  infoLabel: {
    fontSize: 12,
    color: Colors.muted,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.foreground,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.background,
  },
  secondaryAction: {
    backgroundColor: Colors.primary + '10',
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  secondaryActionText: {
    color: Colors.primary,
  },
});