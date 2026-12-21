import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Presiona el botón para recibir un saludo
      </Text>

      <View style={styles.boton}>
        <Button
          title="SALUDAR"
          color="#2563eb"
          onPress={() => Alert.alert('¡Hola!', 'Bienvenido a mi aplicación')}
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
    color: '#1e3a8a',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },

  boton: {
    width: 180,
    borderRadius: 10,
    overflow: 'hidden',
  },
});