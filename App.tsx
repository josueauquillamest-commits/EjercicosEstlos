import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>EDUAPP</Text>
      <Text style={styles.subtitulo}>Menú principal</Text>

      <View style={styles.boton}>
        <Button
          title="Mis cursos"
          color="#2563eb"
          onPress={() => Alert.alert('Cursos', 'Aquí estarán tus cursos')}
        />
      </View>

      <View style={styles.boton}>
        <Button
          title="Tareas"
          color="#16a34a"
          onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas')}
        />
      </View>

      <View style={styles.boton}>
        <Button
          title="Perfil"
          color="#9333ea"
          onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')}
        />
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

  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 10,
  },

  subtitulo: {
    fontSize: 20,
    color: '#374151',
    marginBottom: 30,
  },

  boton: {
    width: 200,
    marginBottom: 15,
  },
});