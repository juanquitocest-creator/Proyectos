import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>UNIDAD EDUCATIVA TECNICO SALESIANO</Text>
      <Text>Bienvenido a la página de la unidad educativa tecnico salesiano!!! 6767</Text>
      <Button
        title="Oferta Académica"
        onPress={() => Alert.alert('¡Hola!', 'Esta es la oferta académica')}
      />
      <Button
        title="Horarios"
        onPress={() => Alert.alert('¡Hola!', 'Estos son los horarios')}
      />
      <Button
        title="Contacto"
        onPress={() => Alert.alert('¡Hola!', 'Este es mi contacto')}
      />
    </View>
  );
}