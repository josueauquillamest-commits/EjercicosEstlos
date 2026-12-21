import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Tecnológico Salesiano</Text>

      <Text style={styles.bienvenida}>
        ¡Bienvenidos a nuestra institución educativa!
      </Text>

      <View style={styles.boton}>
        <Button
          title="Oferta académica"
          color="#2563eb"
          onPress={() =>
            Alert.alert(
              'Oferta académica',
              'Aquí podrás conocer nuestras carreras.'
            )
          }
        />
      </View>

      <View style={styles.boton}>
        <Button
          title="Horarios"
          color="#16a34a"
          onPress={() =>
            Alert.alert(
              'Horarios',
              'Aquí podrás consultar los horarios de clases.'
            )
          }
        />
      </View>

      <View style={styles.boton}>
        <Button
          title="Contacto"
          color="#9333ea"
          onPress={() =>
            Alert.alert(
              'Contacto',
              'Aquí encontrarás la información de contacto.'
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
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1e3a8a',
    textAlign: 'center',
    marginBottom: 15,
  },

  bienvenida: {
    fontSize: 18,
    color: '#374151',
    textAlign: 'center',
    marginBottom: 30,
  },

  boton: {
    width: 220,
    marginBottom: 15,
  },
});