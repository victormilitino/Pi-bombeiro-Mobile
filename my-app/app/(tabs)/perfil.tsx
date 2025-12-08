import React from 'react';
import { StyleSheet, Text, View, ScrollView, SafeAreaView } from 'react-native';
import { Colors } from '@/constants/Colors';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>FB</Text>
          </View>
          <Text style={styles.profileName}>Fulano Bombeiro</Text>
          <Text style={styles.profileRole}>Administrador</Text>
          <Text style={styles.profileEmail}>fulano@bombeiros.gov.br</Text>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Informações Pessoais</Text>
          <Text style={styles.cardText}>• Matrícula: 2023001</Text>
          <Text style={styles.cardText}>• Unidade: Central</Text>
          <Text style={styles.cardText}>• Telefone: (11) 99999-9999</Text>
          <Text style={styles.cardText}>• Turno: Diurno</Text>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Configurações</Text>
          <Text style={styles.cardText}>• Notificações</Text>
          <Text style={styles.cardText}>• Privacidade</Text>
          <Text style={styles.cardText}>• Idioma</Text>
          <Text style={styles.cardText}>• Tema</Text>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Estatísticas</Text>
          <Text style={styles.cardText}>• Ocorrências atendidas: 156</Text>
          <Text style={styles.cardText}>• Tempo de serviço: 3 anos</Text>
          <Text style={styles.cardText}>• Avaliação: ⭐⭐⭐⭐⭐</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.foreground,
    marginBottom: 4,
  },
  profileRole: {
    fontSize: 16,
    color: Colors.muted,
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#9ca3af',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.foreground,
    marginBottom: 12,
  },
  cardText: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 8,
  },
});