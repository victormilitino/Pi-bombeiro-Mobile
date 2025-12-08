import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { Colors } from '@/constants/Colors';
import { dashboardStats } from '@/constants/Data';

export default function ReportsScreen() {
  const reports = [
    { id: '1', title: 'Relatório Semanal', status: 'Pendente', date: '10 Mar 2024', icon: '📅' },
    { id: '2', title: 'Relatório de Equipe', status: 'Em análise', date: '8 Mar 2024', icon: '👥' },
    { id: '3', title: 'Relatório Mensal', status: 'Concluído', date: '1 Mar 2024', icon: '📊' },
    { id: '4', title: 'Relatório de Emergência', status: 'Concluído', date: '28 Fev 2024', icon: '🚨' },
  ];

  const monthlyReports = [
    { month: 'Janeiro', incidents: 45, resolved: 38 },
    { month: 'Fevereiro', incidents: 38, resolved: 32 },
    { month: 'Março', incidents: 52, resolved: 45 },
    { month: 'Abril', incidents: 41, resolved: 36 },
  ];

  const handleReportPress = (id: string) => {
    console.log('Abrir relatório:', id);
  };

  const handleGenerateReport = () => {
    console.log('Gerar novo relatório');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        
        <Text style={styles.title}>📋 Relatórios</Text>

        {/* Botão para gerar relatório */}
        <TouchableOpacity 
          style={styles.generateButton} 
          onPress={handleGenerateReport}
        >
          <Text style={styles.generateButtonText}>📄 Gerar Novo Relatório</Text>
        </TouchableOpacity>

        {/* Estatísticas Gerais */}
        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>Estatísticas Gerais</Text>

          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{dashboardStats.monthlyAverage}</Text>
              <Text style={styles.statLabel}>Média Mensal</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{dashboardStats.resolutionRate}</Text>
              <Text style={styles.statLabel}>Taxa Resolução</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{dashboardStats.avgResponseTime}</Text>
              <Text style={styles.statLabel}>Tempo Médio</Text>
            </View>
          </View>
        </View>

        {/* Relatórios Mensais */}
        <Text style={styles.sectionTitle}>Relatórios Mensais</Text>

        {monthlyReports.map((report) => {
          const percent = (report.resolved / report.incidents) * 100;

          return (
            <View key={report.month} style={styles.monthlyCard}>
              <View style={styles.monthlyHeader}>
                <Text style={styles.monthText}>{report.month}</Text>
                <Text style={styles.monthStats}>
                  {report.resolved}/{report.incidents} resolvidas
                </Text>
              </View>

              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${percent}%` }]} />
              </View>

              <Text style={styles.progressText}>
                {Math.round(percent)}% de eficiência
              </Text>
            </View>
          );
        })}

        {/* Relatórios Recentes */}
        <Text style={styles.sectionTitle}>Relatórios Recentes</Text>

        {reports.map((report) => (
          <TouchableOpacity
            key={report.id}
            style={styles.reportCard}
            onPress={() => handleReportPress(report.id)}
            activeOpacity={0.7}
          >
            <View style={styles.reportHeader}>
              <Text style={styles.reportIcon}>{report.icon}</Text>

              <View style={styles.reportInfo}>
                <Text style={styles.reportTitle}>{report.title}</Text>
                <Text style={styles.reportDate}>{report.date}</Text>
              </View>

              <View
                style={[
                  styles.statusBadge,
                  report.status === 'Concluído' && styles.statusCompleted,
                  report.status === 'Em análise' && styles.statusAnalyzing,
                  report.status === 'Pendente' && styles.statusPending,
                ]}
              >
                <Text style={styles.statusText}>{report.status}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        {/* Exportações */}
        <Text style={styles.sectionTitle}>Exportar</Text>

        <View style={styles.exportGrid}>
          <TouchableOpacity style={styles.exportButton}>
            <Text style={styles.exportIcon}>📥</Text>
            <Text style={styles.exportText}>PDF</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.exportButton}>
            <Text style={styles.exportIcon}>📊</Text>
            <Text style={styles.exportText}>Excel</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.exportButton}>
            <Text style={styles.exportIcon}>📈</Text>
            <Text style={styles.exportText}>Gráficos</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

/* ============================== */
/* ========= STYLES ============= */
/* ============================== */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundLight,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },

  /* HEADER */
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 24,
  },

  /* BOTÃO GERAR RELATÓRIO */
  generateButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 6,
  },
  generateButtonText: {
    color: Colors.background,
    fontSize: 16,
    fontWeight: '600',
  },

  /* CARTÃO DE ESTATÍSTICAS */
  statsCard: {
    backgroundColor: Colors.background,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.border,
    elevation: 3,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.foreground,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.muted,
    textAlign: 'center',
  },

  /* TÍTULOS DAS SESSÕES */
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.foreground,
    marginBottom: 16,
    marginTop: 8,
  },

  /* RELATÓRIOS MENSAIS */
  monthlyCard: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  monthlyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  monthText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.foreground,
  },
  monthStats: {
    fontSize: 14,
    color: Colors.muted,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.secondary,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.success,
  },
  progressText: {
    fontSize: 12,
    color: Colors.muted,
    textAlign: 'right',
  },

  /* RELATÓRIOS RECENTES */
  reportCard: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  reportHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reportIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  reportInfo: {
    flex: 1,
  },
  reportTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.foreground,
  },
  reportDate: {
    fontSize: 12,
    color: Colors.muted,
  },

  /* STATUS */
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusCompleted: {
    backgroundColor: '#d1fae5',
  },
  statusAnalyzing: {
    backgroundColor: '#fef3c7',
  },
  statusPending: {
    backgroundColor: '#fee2e2',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.foreground,
  },

  /* EXPORTAÇÕES */
  exportGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  exportButton: {
    flex: 0.32,
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  exportIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  exportText: {
    fontSize: 14,
    fontWeight: '500',
  },
});