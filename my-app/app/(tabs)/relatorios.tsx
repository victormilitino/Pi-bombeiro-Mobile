import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Modal,
  TouchableWithoutFeedback,
  Platform,
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5, Feather } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function RelatorioScreen() {
  const [dataInicio, setDataInicio] = useState(new Date());
  const [dataFim, setDataFim] = useState(new Date());
  const [tipoRelatorio, setTipoRelatorio] = useState('');
  const [filtroRecursos, setFiltroRecursos] = useState('');
  const [modalVisivel, setModalVisivel] = useState(false);
  const [modalTipo, setModalTipo] = useState('');
  const [showDatePickerInicio, setShowDatePickerInicio] = useState(false);
  const [showDatePickerFim, setShowDatePickerFim] = useState(false);

  const tiposRelatorio = [
    { id: 'diario', label: 'Relatório Diário', icon: 'calendar-outline' },
    { id: 'semanal', label: 'Relatório Semanal', icon: 'calendar-clear-outline' },
    { id: 'mensal', label: 'Relatório Mensal', icon: 'calendar' },
    { id: 'personalizado', label: 'Período Personalizado', icon: 'time-outline' },
  ];

  const tiposOcorrencia = [
    { id: 'incendio', label: 'Incêndio' },
    { id: 'resgate', label: 'Resgate' },
    { id: 'acidente', label: 'Acidente' },
    { id: 'vazamento', label: 'Vazamento' },
    { id: 'outros', label: 'Outros' },
  ];

  const recursos = [
    { id: '1-3', label: '1-3 recursos' },
    { id: '4-6', label: '4-6 recursos' },
    { id: '7+', label: '7+ recursos' },
  ];

  const estatisticas = [
    { id: 'total', label: 'Total de Ocorrências', valor: '156', variacao: '+12%', cor: Colors.primary, icon: 'bar-chart' },
    { id: 'tempo-medio', label: 'Tempo Médio', valor: '32 min', variacao: '-8%', cor: Colors.success, icon: 'time' },
    { id: 'resolvidas', label: 'Resolvidas', valor: '142', variacao: '+5%', cor: Colors.success, icon: 'checkmark-circle' },
    { id: 'ativas', label: 'Ativas', valor: '14', variacao: '+2', cor: Colors.warning, icon: 'alert-circle' },
  ];

  const metricasPorTipo = [
    { tipo: 'Incêndio', quantidade: 45, porcentagem: 28.8 },
    { tipo: 'Resgate', quantidade: 32, porcentagem: 20.5 },
    { tipo: 'Acidente', quantidade: 28, porcentagem: 17.9 },
    { tipo: 'Vazamento', quantidade: 25, porcentagem: 16.0 },
    { tipo: 'Outros', quantidade: 26, porcentagem: 16.7 },
  ];

  const formatarData = (data: Date) => {
    return data.toLocaleDateString('pt-BR');
  };

  const handleGerarRelatorio = () => {
    console.log('Gerando relatório...', {
      tipoRelatorio,
      dataInicio: formatarData(dataInicio),
      dataFim: formatarData(dataFim),
      filtroRecursos,
    });
    // Lógica para gerar relatório
  };

  const handleExportar = () => {
    console.log('Exportando relatório...');
    // Lógica para exportar
  };

  const abrirModal = (tipo: string) => {
    setModalTipo(tipo);
    setModalVisivel(true);
  };

  const selecionarItem = (id: string) => {
    if (modalTipo === 'tipoRelatorio') {
      setTipoRelatorio(id);
    } else if (modalTipo === 'filtroRecursos') {
      setFiltroRecursos(id);
    }
    setModalVisivel(false);
  };

  const getLabelSelecionado = (id: string, lista: Array<{id: string, label: string}>) => {
    const item = lista.find(item => item.id === id);
    return item ? item.label : 'Selecionar...';
  };

  const renderModal = () => {
    let titulo = '';
    let itens: Array<{id: string, label: string}> = [];

    switch (modalTipo) {
      case 'tipoRelatorio':
        titulo = 'Tipo de Relatório';
        itens = tiposRelatorio;
        break;
      case 'filtroRecursos':
        titulo = 'Recursos Mobilizados';
        itens = recursos;
        break;
    }

    return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisivel}
        onRequestClose={() => setModalVisivel(false)}
      >
        <TouchableWithoutFeedback onPress={() => setModalVisivel(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalContent}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>{titulo}</Text>
                  <TouchableOpacity onPress={() => setModalVisivel(false)}>
                    <Ionicons name="close" size={24} color={Colors.foreground} />
                  </TouchableOpacity>
                </View>
                <ScrollView style={styles.modalList}>
                  {itens.map((item) => (
                    <TouchableOpacity
                      key={item.id}
                      style={styles.modalItem}
                      onPress={() => selecionarItem(item.id)}
                    >
                      <Text style={styles.modalItemText}>{item.label}</Text>
                      {(modalTipo === 'tipoRelatorio' && tipoRelatorio === item.id) ||
                       (modalTipo === 'filtroRecursos' && filtroRecursos === item.id) ? (
                        <Ionicons name="checkmark" size={20} color={Colors.primary} />
                      ) : null}
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    );
  };

  const renderDatePicker = () => {
    if (Platform.OS === 'ios') {
      return (
        <Modal
          animationType="slide"
          transparent={true}
          visible={showDatePickerInicio || showDatePickerFim}
        >
          <View style={styles.datePickerModal}>
            <View style={styles.datePickerContainer}>
              <View style={styles.datePickerHeader}>
                <TouchableOpacity onPress={() => {
                  setShowDatePickerInicio(false);
                  setShowDatePickerFim(false);
                }}>
                  <Text style={styles.datePickerButton}>Concluir</Text>
                </TouchableOpacity>
              </View>
              <DateTimePicker
                value={showDatePickerInicio ? dataInicio : dataFim}
                mode="date"
                display="spinner"
                onChange={(event, date) => {
                  if (date) {
                    if (showDatePickerInicio) setDataInicio(date);
                    if (showDatePickerFim) setDataFim(date);
                  }
                }}
                style={styles.datePicker}
              />
            </View>
          </View>
        </Modal>
      );
    }

    if (showDatePickerInicio || showDatePickerFim) {
      return (
        <DateTimePicker
          value={showDatePickerInicio ? dataInicio : dataFim}
          mode="date"
          display="default"
          onChange={(event, date) => {
            setShowDatePickerInicio(false);
            setShowDatePickerFim(false);
            if (date) {
              if (showDatePickerInicio) setDataInicio(date);
              if (showDatePickerFim) setDataFim(date);
            }
          }}
        />
      );
    }

    return null;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <View style={styles.titleContainer}>
              <View style={styles.titleIcon}>
                <Ionicons name="document-text-outline" size={32} color={Colors.primary} />
              </View>
              <View>
                <Text style={styles.title}>Relatórios</Text>
                <Text style={styles.subtitle}>Análise e estatísticas das ocorrências</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Filtros */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Configurar Relatório</Text>
          
          <View style={styles.filtrosContainer}>
            {/* Tipo de Relatório */}
            <View style={styles.filtroItem}>
              <Text style={styles.filtroLabel}>Tipo de Relatório</Text>
              <TouchableOpacity 
                style={styles.selectButton}
                onPress={() => abrirModal('tipoRelatorio')}
              >
                <Text style={styles.selectButtonText}>
                  {getLabelSelecionado(tipoRelatorio, tiposRelatorio)}
                </Text>
                <Ionicons name="chevron-down" size={20} color={Colors.muted} />
              </TouchableOpacity>
            </View>

            {/* Período */}
            <View style={styles.filtroItem}>
              <Text style={styles.filtroLabel}>Período</Text>
              <View style={styles.periodoContainer}>
                <TouchableOpacity 
                  style={[styles.dateButton, styles.dateButtonLeft]}
                  onPress={() => setShowDatePickerInicio(true)}
                >
                  <Ionicons name="calendar-outline" size={18} color={Colors.primary} />
                  <Text style={styles.dateButtonText}>{formatarData(dataInicio)}</Text>
                </TouchableOpacity>
                <Text style={styles.periodoSeparator}>até</Text>
                <TouchableOpacity 
                  style={[styles.dateButton, styles.dateButtonRight]}
                  onPress={() => setShowDatePickerFim(true)}
                >
                  <Ionicons name="calendar-outline" size={18} color={Colors.primary} />
                  <Text style={styles.dateButtonText}>{formatarData(dataFim)}</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Recursos */}
            <View style={styles.filtroItem}>
              <Text style={styles.filtroLabel}>Recursos Mobilizados</Text>
              <TouchableOpacity 
                style={styles.selectButton}
                onPress={() => abrirModal('filtroRecursos')}
              >
                <Text style={styles.selectButtonText}>
                  {getLabelSelecionado(filtroRecursos, recursos)}
                </Text>
                <Ionicons name="chevron-down" size={20} color={Colors.muted} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Estatísticas */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Visão Geral</Text>
          <View style={styles.estatisticasGrid}>
            {estatisticas.map((estatistica) => (
              <View key={estatistica.id} style={styles.estatisticaCard}>
                <View style={styles.estatisticaHeader}>
                  <View style={[styles.estatisticaIcon, { backgroundColor: estatistica.cor + '20' }]}>
                    <Ionicons name={estatistica.icon as any} size={20} color={estatistica.cor} />
                  </View>
                  <Text style={[styles.variacao, { color: estatistica.variacao.startsWith('+') ? Colors.success : Colors.warning }]}>
                    {estatistica.variacao}
                  </Text>
                </View>
                <Text style={styles.estatisticaValor}>{estatistica.valor}</Text>
                <Text style={styles.estatisticaLabel}>{estatistica.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Distribuição por Tipo */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Distribuição por Tipo</Text>
            <TouchableOpacity>
              <Text style={styles.verTudo}>Ver tudo</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.distribuicaoContainer}>
            {metricasPorTipo.map((metrica) => (
              <View key={metrica.tipo} style={styles.metricaItem}>
                <View style={styles.metricaHeader}>
                  <View style={styles.metricaTipo}>
                    <View style={[styles.metricaDot, { backgroundColor: Colors.primary }]} />
                    <Text style={styles.metricaNome}>{metrica.tipo}</Text>
                  </View>
                  <Text style={styles.metricaQuantidade}>{metrica.quantidade}</Text>
                </View>
                <View style={styles.progressBar}>
                  <View 
                    style={[
                      styles.progressFill, 
                      { width: `${metrica.porcentagem}%`, backgroundColor: Colors.primary }
                    ]} 
                  />
                </View>
                <Text style={styles.metricaPorcentagem}>{metrica.porcentagem.toFixed(1)}%</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Botões de Ação */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={handleGerarRelatorio}
          >
            <Ionicons name="analytics-outline" size={20} color={Colors.background} />
            <Text style={styles.primaryButtonText}>Gerar Relatório</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.secondaryButton}
            onPress={handleExportar}
          >
            <Ionicons name="download-outline" size={20} color={Colors.primary} />
            <Text style={styles.secondaryButtonText}>Exportar PDF</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {renderModal()}
      {renderDatePicker()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundLight,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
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
  section: {
    backgroundColor: Colors.background,
    marginTop: 12,
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.foreground,
  },
  verTudo: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
  },
  filtrosContainer: {
    marginTop: 10,
  },
  filtroItem: {
    marginBottom: 20,
  },
  filtroLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.foreground,
    marginBottom: 8,
  },
  selectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.secondary,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  selectButtonText: {
    fontSize: 16,
    color: Colors.foreground,
  },
  periodoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.secondary,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dateButtonLeft: {
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
    borderRightWidth: 0,
  },
  dateButtonRight: {
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
    borderLeftWidth: 0,
  },
  dateButtonText: {
    fontSize: 16,
    color: Colors.foreground,
    marginLeft: 8,
  },
  periodoSeparator: {
    fontSize: 14,
    color: Colors.muted,
    marginHorizontal: 12,
  },
  estatisticasGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  estatisticaCard: {
    width: '48%',
    backgroundColor: Colors.secondary,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  estatisticaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  estatisticaIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  variacao: {
    fontSize: 12,
    fontWeight: '600',
  },
  estatisticaValor: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.foreground,
    marginBottom: 4,
  },
  estatisticaLabel: {
    fontSize: 12,
    color: Colors.muted,
  },
  distribuicaoContainer: {
    marginTop: 10,
  },
  metricaItem: {
    marginBottom: 20,
  },
  metricaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  metricaTipo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  metricaDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  metricaNome: {
    fontSize: 14,
    color: Colors.foreground,
    flex: 1,
  },
  metricaQuantidade: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.foreground,
  },
  progressBar: {
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  metricaPorcentagem: {
    fontSize: 12,
    color: Colors.muted,
    textAlign: 'right',
  },
  actionsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    backgroundColor: Colors.background,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    marginBottom: 12,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.background,
    marginLeft: 10,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    borderRadius: 12,
    paddingVertical: 16,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
    marginLeft: 10,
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
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.foreground,
  },
  modalList: {
    padding: 20,
  },
  modalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalItemText: {
    fontSize: 16,
    color: Colors.foreground,
  },
  datePickerModal: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  datePickerContainer: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  datePickerHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  datePickerButton: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: '600',
  },
  datePicker: {
    height: 200,
    width: '100%',
  },
});