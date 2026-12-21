import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.perfil}>
        <Text style={styles.titulo}>MI PERFIL</Text>

        <Text style={styles.texto}>Nombre: Josue Auquilla</Text>
        <Text style={styles.texto}>Curso: Segundo BGU</Text>
        <Text style={styles.texto}>Especialidad: Desarrollo de Software</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e8f4ff',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  perfil: {
    backgroundColor: '#ffffff',
    padding: 25,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#2563eb',
  },

  titulo: {
    color: '#2563eb',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  texto: {
    color: '#333333',
    fontSize: 18,
    marginBottom: 10,
  },
});