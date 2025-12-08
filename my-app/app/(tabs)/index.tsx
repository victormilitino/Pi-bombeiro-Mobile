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
import { Colors } from '@/constants/Colors';
import { incidentsData, dashboardStats, userProfile } from '@/constants/Data';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return Colors.priorityHigh;
      case 'medium': return Colors.priorityMedium;
      case 'low': return Colors.priorityLow;
      default: return Colors.muted;
    }
  };

  const getStatusColor = (status: string) => {
    if (status.includes('Resolvido')) return Colors.success;
    if (status.includes('Em Análise')) return Colors.warning;
    if (status.includes('Em Andamento')) return Colors.info;
    if (status.includes('Novo')) return Colors.primary;
    return Colors.muted;
  };

  const handleNewIncident = () => {
    console.log('Nova ocorrência');
  };

  const handleViewMap = () => {
    console.log('Abrir mapa');
  };

  const handleViewCritical = () => {
    console.log('Ver críticas');
  };

  const handleIncidentPress = (id: string) => {
    console.log('Ver detalhes da ocorrência:', id);
  };

  const handleNotifications = () => {
    console.log('Abrir notificações');
  };

  const handleSearch = () => {
    console.log('Buscar:', searchQuery);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {userProfile.name.split(' ').map(n => n[0]).join('')}
            </Text>
          </View>
          <View>
            <Text style={styles.userName}>{userProfile.name}</Text>
            <Text style={styles.userRole}>{userProfile.role}</Text>
          </View>
        </View>
        <TouchableOpacity 
          style={styles.notificationButton} 
          onPress={handleNotifications}
        >
          <Text style={styles.bellIcon}>🔔</Text>
          <View style={styles.notificationBadge}>
            <Text style={styles.notificationText}>3</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar ocorrências..."
          placeholderTextColor={Colors.muted}
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Welcome Section */}
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeTitle}>🚒 Pi Bombeiro Mobile</Text>
          <Text style={styles.welcomeText}>
            Sistema de gerenciamento de ocorrências em tempo real
          </Text>
        </View>

        {/* Primary Action Button */}
        <TouchableOpacity 
          style={styles.primaryButton} 
          onPress={handleNewIncident}
        >
          <Text style={styles.primaryButtonText}>➕ Nova Ocorrência</Text>
        </TouchableOpacity>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Ações Rápidas</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity 
            style={styles.actionCard} 
            onPress={handleViewMap}
          >
            <Text style={styles.actionIcon}>📍</Text>
            <Text style={styles.actionTitle}>Mapa</Text>
            <Text style={styles.actionSubtitle}>Ocorrências</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionCard} 
            onPress={handleViewCritical}
          >
            <Text style={styles.actionIcon}>🔥</Text>
            <Text style={styles.actionTitle}>Críticas</Text>
            <Text style={styles.actionSubtitle}>{dashboardStats.critical} ativas</Text>
          </TouchableOpacity>
        </View>

        {/* Dashboard Stats */}
        <Text style={styles.sectionTitle}>Dashboard</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{dashboardStats.total}</Text>
            <Text style={styles.statLabel}>Total Ocorrências</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{dashboardStats.inProgress}</Text>
            <Text style={styles.statLabel}>Em Andamento</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{dashboardStats.resolved}</Text>
            <Text style={styles.statLabel}>Resolvidas</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{dashboardStats.critical}</Text>
            <Text style={styles.statLabel}>Críticas</Text>
          </View>
        </View>

        {/* Recent Incidents */}
        <Text style={styles.sectionTitle}>Ocorrências Recentes</Text>
        
        {incidentsData.map((incident) => (
          <TouchableOpacity 
            key={incident.id} 
            style={styles.incidentCard}
            onPress={() => handleIncidentPress(incident.id)}
            activeOpacity={0.7}
          >
            <View style={styles.incidentHeader}>
              <View style={[styles.priorityDot, { 
                backgroundColor: getPriorityColor(incident.priority) 
              }]} />
              <Text style={styles.incidentType}>{incident.type}</Text>
              <Text style={styles.incidentTime}>{incident.time}</Text>
            </View>
            <Text style={styles.incidentLocation}>{incident.location}</Text>
            <Text style={styles.incidentDescription}>{incident.description}</Text>
            <View style={styles.incidentFooter}>
              <View style={styles.statusContainer}>
                <Text style={[
                  styles.incidentStatus, 
                  { color: getStatusColor(incident.status) }
                ]}>
                  {incident.status}
                </Text>
                <Text style={styles.assignedTo}>{incident.assignedTo}</Text>
              </View>
              <View style={styles.priorityContainer}>
                <Text style={styles.priorityLabel}>
                  Prioridade: {incident.priority === 'high' ? 'Alta' : 
                              incident.priority === 'medium' ? 'Média' : 'Baixa'}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundLight,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
    backgroundColor: Colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatarText: {
    color: Colors.background,
    fontSize: 18,
    fontWeight: 'bold',
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.foreground,
    marginBottom: 2,
  },
  userRole: {
    fontSize: 14,
    color: Colors.muted,
  },
  notificationButton: {
    position: 'relative',
    padding: 8,
  },
  bellIcon: {
    fontSize: 24,
    color: Colors.foregroundLight,
  },
  notificationBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: Colors.danger,
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.background,
  },
  notificationText: {
    color: Colors.background,
    fontSize: 10,
    fontWeight: 'bold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: Colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  searchIcon: {
    fontSize: 20,
    marginRight: 10,
    color: Colors.muted,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.foreground,
    paddingVertical: 8,
  },
  filterButton: {
    padding: 8,
    marginLeft: 8,
  },
  filterIcon: {
    fontSize: 20,
    color: Colors.foregroundLight,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  welcomeCard: {
    backgroundColor: Colors.primary,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.background,
    marginBottom: 8,
  },
  welcomeText: {
    fontSize: 14,
    color: '#dbeafe',
    lineHeight: 20,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  primaryButtonText: {
    color: Colors.background,
    fontSize: 16,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.foreground,
    marginBottom: 16,
    marginTop: 8,
  },
  actionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  actionCard: {
    flex: 0.48,
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.foreground,
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 12,
    color: Colors.muted,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    width: '48%',
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.muted,
    marginTop: 4,
    textAlign: 'center',
  },
  incidentCard: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  incidentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  priorityDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  incidentType: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: Colors.foreground,
  },
  incidentTime: {
    fontSize: 12,
    color: Colors.muted,
  },
  incidentLocation: {
    fontSize: 14,
    color: Colors.foregroundLight,
    marginBottom: 4,
  },
  incidentDescription: {
    fontSize: 13,
    color: Colors.muted,
    marginBottom: 12,
    fontStyle: 'italic',
  },
  incidentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusContainer: {
    flex: 1,
  },
  incidentStatus: {
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 2,
  },
  assignedTo: {
    fontSize: 11,
    color: Colors.muted,
  },
  priorityContainer: {
    alignItems: 'flex-end',
  },
  priorityLabel: {
    fontSize: 11,
    color: Colors.muted,
    backgroundColor: Colors.secondary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
});