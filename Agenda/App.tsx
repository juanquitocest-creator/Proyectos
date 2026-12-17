import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi Agenda</Text>
      <Text>Juan Diego Quito Chauca</Text>
      <Button
        title="Clases"
        onPress={() => Alert.alert('¡Hola!', 'Mañana: Lengua e Historia')}
      />
      <Button
        title="Actividades"
        onPress={() => Alert.alert('¡Hola!', 'Actividad de mate!!')}
      />
      <Button
        title="Recordatorios"
        onPress={() => Alert.alert('¡Hola!', 'Acabar aplicaciones móviles')}
      />
    </View>
  );
}
