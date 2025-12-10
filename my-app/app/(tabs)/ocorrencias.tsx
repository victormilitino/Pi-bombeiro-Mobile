import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5, Feather } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { incidentsData } from '@/constants/Data';

export default function IncidentsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  
  const filters = [
    { id: 'all', label: 'Todas', icon: 'layers-outline' },
    { id: 'high', label: 'Alta', icon: 'alert-circle' },
    { id: 'medium', label: 'Média', icon: 'alert' },
    { id: 'low', label: 'Baixa', icon: 'information-circle' },
    { id: 'active', label: 'Ativas', icon: 'activity' },
    { id: 'resolved', label: 'Resolvidas', icon: 'checkmark-circle' },
  ];

  const filteredIncidents = incidentsData.filter(incident => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'high' && incident.priority === 'high') return true;
    if (activeFilter === 'medium' && incident.priority === 'medium') return true;
    if (activeFilter === 'low' && incident.priority === 'low') return true;
    if (activeFilter === 'active' && !incident.status.includes('Resolvido')) return true;
    if (activeFilter === 'resolved' && incident.status.includes('Resolvido')) return true;
    return false;
  });

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return { icon: 'fire', iconSet: 'FontAwesome5', color: Colors.priorityHigh };
      case 'medium': return { icon: 'exclamation-triangle', iconSet: 'FontAwesome5', color: Colors.priorityMedium };
      case 'low': return { icon: 'info-circle', iconSet: 'FontAwesome5', color: Colors.priorityLow };
      default: return { icon: 'circle', iconSet: 'Feather', color: Colors.muted };
    }
  };

  const getStatusIcon = (status: string) => {
    if (status.includes('Resolvido')) return { icon: 'checkmark-circle', color: Colors.success };
    if (status.includes('Em Análise')) return { icon: 'search', color: Colors.warning };
    if (status.includes('Em Andamento')) return { icon: 'play-circle', color: Colors.info };
    if (status.includes('Novo')) return { icon: 'star', color: Colors.primary };
    return { icon: 'help-circle', color: Colors.muted };
  };

  const renderIcon = (iconSet: string, icon: string, size: number, color: string) => {
    switch (iconSet) {
      case 'Ionicons':
        return <Ionicons name={icon as any} size={size} color={color} />;
      case 'MaterialIcons':
        return <MaterialIcons name={icon as any} size={size} color={color} />;
      case 'FontAwesome5':
        return <FontAwesome5 name={icon as any} size={size} color={color} solid />;
      case 'Feather':
        return <Feather name={icon as any} size={size} color={color} />;
      default:
        return <Ionicons name={icon as any} size={size} color={color} />;
    }
  };

  const handleIncidentPress = (id: string) => {
    console.log('Abrir detalhes da ocorrência:', id);
  };

  const handleSearch = () => {
    console.log('Buscar:', searchQuery);
  };

  const handleAddIncident = () => {
    console.log('Adicionar nova ocorrência');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View style={styles.titleContainer}>
            <View style={styles.titleIcon}>
              {renderIcon('Ionicons', 'warning-outline', 32, Colors.primary)}
            </View>
            <View>
              <Text style={styles.title}>Ocorrências</Text>
              <Text style={styles.subtitle}>
                {filteredIncidents.length} ocorrência{filteredIncidents.length !== 1 ? 's' : ''} encontrada{filteredIncidents.length !== 1 ? 's' : ''}
              </Text>
            </View>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            {renderIcon('Ionicons', 'notifications-outline', 24, Colors.foreground)}
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          {renderIcon('Ionicons', 'search', 20, Colors.muted)}
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar por localização, tipo..."
            placeholderTextColor={Colors.muted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              {renderIcon('Ionicons', 'close-circle', 20, Colors.muted)}
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity style={styles.filterButton}>
          {renderIcon('Ionicons', 'options-outline', 24, Colors.foreground)}
        </TouchableOpacity>
      </View>

      {/* Filters */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.filtersContainer}
        contentContainerStyle={styles.filtersContent}
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <TouchableOpacity
              key={filter.id}
              style={[
                styles.filterPill,
                isActive && styles.filterButtonActive,
              ]}
              onPress={() => setActiveFilter(filter.id)}
            >
              {renderIcon('Ionicons', filter.icon, 16, isActive ? Colors.background : Colors.foregroundLight)}
              <Text style={[
                styles.filterText,
                isActive && styles.filterTextActive,
              ]}>
                {filter.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Incidents List */}
      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {filteredIncidents.length > 0 ? (
          filteredIncidents.map((incident) => {
            const priorityIcon = getPriorityIcon(incident.priority);
            const statusIcon = getStatusIcon(incident.status);
            
            return (
              <TouchableOpacity
                key={incident.id}
                style={styles.incidentCard}
                onPress={() => handleIncidentPress(incident.id)}
                activeOpacity={0.7}
              >
                <View style={styles.incidentHeader}>
                  <View style={styles.incidentTypeContainer}>
                    {renderIcon(priorityIcon.iconSet, priorityIcon.icon, 14, priorityIcon.color)}
                    <Text style={styles.incidentType}>{incident.type}</Text>
                  </View>
                  <View style={styles.statusContainer}>
                    {renderIcon('Ionicons', statusIcon.icon, 12, statusIcon.color)}
                    <Text style={[
                      styles.statusText,
                      { color: statusIcon.color }
                    ]}>
                      {incident.status}
                    </Text>
                  </View>
                </View>
                
                <View style={styles.incidentDetails}>
                  <View style={styles.detailRow}>
                    <View style={styles.detailIcon}>
                      {renderIcon('Ionicons', 'location-outline', 16, Colors.muted)}
                    </View>
                    <Text style={styles.detailText} numberOfLines={2}>
                      {incident.location}
                    </Text>
                  </View>
                  <View style={styles.detailRow}>
                    <View style={styles.detailIcon}>
                      {renderIcon('Ionicons', 'time-outline', 16, Colors.muted)}
                    </View>
                    <Text style={styles.detailText}>{incident.time}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <View style={styles.detailIcon}>
                      {renderIcon('Ionicons', 'people-outline', 16, Colors.muted)}
                    </View>
                    <Text style={styles.detailText}>{incident.assignedTo}</Text>
                  </View>
                </View>

                <View style={styles.incidentFooter}>
                  <View style={styles.priorityContainer}>
                    <Text style={styles.priorityLabel}>
                      Prioridade: 
                      <Text style={[
                        styles.priorityValue,
                        { color: priorityIcon.color }
                      ]}>
                        {incident.priority === 'high' ? ' Alta' : 
                         incident.priority === 'medium' ? ' Média' : ' Baixa'}
                      </Text>
                    </Text>
                  </View>
                  <View style={styles.actionButtons}>
                    <TouchableOpacity style={styles.viewButton}>
                      {renderIcon('Ionicons', 'chevron-forward', 16, Colors.background)}
                    </TouchableOpacity>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })
        ) : (
          <View style={styles.emptyState}>
            {renderIcon('Ionicons', 'document-outline', 80, Colors.muted)}
            <Text style={styles.emptyTitle}>Nenhuma ocorrência encontrada</Text>
            <Text style={styles.emptyText}>
              Tente mudar os filtros ou criar uma nova ocorrência
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab} onPress={handleAddIncident}>
        {renderIcon('Ionicons', 'add', 32, Colors.background)}
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundLight,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    backgroundColor: Colors.background,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleIcon: {
    marginRight: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.foreground,
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.muted,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: Colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: 12,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.secondary,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.foreground,
  },
  filterButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filtersContainer: {
    backgroundColor: Colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  filtersContent: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 8,
  },
  filterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: Colors.secondary,
    gap: 6,
  },
  filterButtonActive: {
    backgroundColor: Colors.primary,
  },
  filterText: {
    fontSize: 14,
    color: Colors.foregroundLight,
    fontWeight: '500',
  },
  filterTextActive: {
    color: Colors.background,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 100,
  },
  incidentCard: {
    backgroundColor: Colors.background,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  incidentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  incidentTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 8,
  },
  incidentType: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.foreground,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.secondary + '20',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  incidentDetails: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailIcon: {
    width: 24,
    marginRight: 10,
  },
  detailText: {
    fontSize: 14,
    color: Colors.foregroundLight,
    flex: 1,
  },
  incidentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  priorityContainer: {
    flex: 1,
  },
  priorityLabel: {
    fontSize: 13,
    color: Colors.muted,
  },
  priorityValue: {
    fontWeight: '600',
    marginLeft: 4,
  },
  actionButtons: {
    flexDirection: 'row',
  },
  viewButton: {
    backgroundColor: Colors.primary,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.foreground,
    marginTop: 20,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: Colors.muted,
    textAlign: 'center',
    maxWidth: 300,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});