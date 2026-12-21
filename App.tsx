import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Mi agenda</Text>

      <Text style={styles.nombre}>Josue Auquilla</Text>

      <View style={styles.boton}>
        <Button
          title="Clases"
          color="#2563eb"
          onPress={() =>
            Alert.alert('Clases', 'Aquí podrás consultar tus clases.')
          }
        />
      </View>

      <View style={styles.boton}>
        <Button
          title="Actividades"
          color="#16a34a"
          onPress={() =>
            Alert.alert('Actividades', 'Aquí podrás consultar tus actividades.')
          }
        />
      </View>

      <View style={styles.boton}>
        <Button
          title="Recordatorios"
          color="#9333ea"
          onPress={() =>
            Alert.alert(
              'Recordatorios',
              'Aquí podrás consultar tus recordatorios.'
            )
          }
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

  nombre: {
    fontSize: 20,
    color: '#374151',
    marginBottom: 30,
  },

  boton: {
    width: 220,
    marginBottom: 15,
  },
});