import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [expandedCard, setExpandedCard] = useState(null);

  const ponds = [
    {
      id: 'VE208',
      area: '12.78ha',
      alimDia: 180,
      povoamento: { data: '--', peso: 0, densidade: 0 },
      biometria: { dias: 0, atual: 0, semanal: 0, diario: 0, anterior: 0 },
      alimentacao: { atual: 0, total: 26080 },
    },
    {
      id: 'VE209',
      area: '9.71ha',
      alimDia: 5,
      povoamento: { data: '10/04/25', peso: 0.80, densidade: 10 },
      biometria: { dias: '--', atual: 0, semanal: 0 },
      alimentacao: {},
    },
    {
      id: 'VE210',
      area: '11.01ha',
      alimDia: 480,
      povoamento: { data: '15/06/25', peso: 0.38, densidade: 8.8 },
      biometria: { data: '03/08/25', atual: 14.72, semanal: 1.67 },
      alimentacao: {},
    },
  ];

  const toggleExpand = (id) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', padding: 20 }}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Rovester.AI</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconButton}>
            <Feather name="search" size={24} color="#6B21A8" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Feather name="bell" size={24} color="#6B21A8" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Botões principais */}
      <View style={styles.mainActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Feather name="package" size={20} color="#6B21A8" />
          <Text style={styles.actionText}>Alimentar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Feather name="clipboard" size={20} color="#6B21A8" />
          <Text style={styles.actionText}>Reg. Biometria</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Feather name="arrow-right" size={20} color="#6B21A8" />
          <Text style={styles.actionText}>Povoar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Feather name="activity" size={20} color="#6B21A8" />
          <Text style={styles.actionText}>Despescar</Text>
        </TouchableOpacity>
      </View>

      {/* Filtros */}
      <View style={styles.filters}>
        <TouchableOpacity style={[styles.filterButton, styles.activeFilter]}>
          <Text style={styles.filterTextActive}>Todos</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterText}>Engorda</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterText}>Berçário</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de viveiros */}
      <ScrollView style={{ marginTop: 10 }}>
        {ponds.map((pond) => {
          const expanded = expandedCard === pond.id;
          return (
            <TouchableOpacity
              key={pond.id}
              style={styles.pondCard}
              onPress={() => toggleExpand(pond.id)}
              activeOpacity={0.8}
            >
              <Text style={styles.pondTitle}>
                {pond.id} {pond.area}
              </Text>
              <Text style={styles.pondInfo}>
                Alim: {pond.alimDia} kg/dia
              </Text>

              {!expanded && (
                <View style={{ marginTop: 5 }}>
                  <Text>P. Atual: {pond.biometria.atual ?? '--'} g</Text>
                  <Text>{pond.povoamento.densidade} cam/m²</Text>
                </View>
              )}

              {expanded && (
                <View style={{ marginTop: 10, flexDirection: 'row', gap: 80 }}>
                  {/* Povoamento */}
                  <View style={{ marginBottom: 10 }}>
                    <Text style={styles.sectionTitle}>Povoamento</Text>
                    <Text>
                      {pond.povoamento.data} | {pond.povoamento.peso} g |{' '}
                      {pond.povoamento.densidade} cam/m²
                    </Text>
                  </View>

                  {/* Biometria */}
                  <View style={{ marginBottom: 10 }}>
                    <Text style={styles.sectionTitle}>Biometria</Text>
                    {pond.biometria.data ? (
                      <Text>
                        {pond.biometria.data} | {pond.biometria.atual} g |{' '}
                        {pond.biometria.semanal} g/sem
                      </Text>
                    ) : (
                      <Text>
                        {pond.biometria.dias} dias | P. Atual {pond.biometria.atual} g | P. Ant.{' '}
                        {pond.biometria.anterior ?? 0} g
                      </Text>
                    )}
                  </View>

                  {/* Alimentação */}
                  {pond.alimentacao.total !== undefined && (
                    <View style={{ marginBottom: 10 }}>
                      <Text style={styles.sectionTitle}>Alimentação</Text>
                      <Text>
                        {pond.alimentacao.atual} de {pond.alimDia} kg/dia
                      </Text>
                      <Text>{pond.alimentacao.total} kg/total</Text>
                    </View>
                  )}
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = {
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerActions: {
    flexDirection: 'row',
  },
  iconButton: {
    padding: 5,
    marginRight: 15
  },
  mainActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20
  },
  actionButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3E8FF',
    padding: 10,
    borderRadius: 10,
    width: 350,
    height: 70
  },
  actionText: {
    fontSize: 12,
    marginTop: 5,
    textAlign: 'center'
  },
  filters: {
    flexDirection: 'row',
    marginBottom: 10
  },
  filterButton: {
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 15,
    backgroundColor: '#E5E5E5',
    marginRight: 8
  },
  activeFilter: {
    backgroundColor: '#6B21A8'
  },
  filterText: {
    color: '#000'
  },
  filterTextActive: {
    color: '#fff',
    fontWeight: 'bold'
  },
  pondCard: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
  },
  pondTitle: {
    fontWeight: 'bold',
    fontSize: 16
  },
  pondInfo: {
    color: '#555',
    marginTop: 5
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginTop: 10
  }
};
