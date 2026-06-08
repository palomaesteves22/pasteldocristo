import { NavigationContainer } from '@react-navigation/native';
import StackNavigator from './src/navigation/StackNavigator';
import { Text } from 'react-native';

export default function App() {
  return (
    <NavigationContainer>
      {/* <StackNavigator /> */}
      <Text>Teste</Text>
    </NavigationContainer>
  );
}