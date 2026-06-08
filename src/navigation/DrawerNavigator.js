import React from 'react';

import { createDrawerNavigator } from '@react-navigation/drawer';

import TabNavigator from './TabNavigator';

import PerfilScreen from '../screens/PerfilScreen';
import PedidosScreen from '../screens/PedidoScreen';
import EnderecosScreen from '../screens/EnderecoScreen';
import FormasPagamentoScreen from '../screens/FormasPagamentoScreen';
import CarrinhoScreen from '../screens/CarrinhoScreen';
import AjudaScreen from '../screens/AjudaScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown:false,
        drawerActiveTintColor:'#F9A825'
      }}
    >
      <Drawer.Screen
        name="Início"
        component={TabNavigator}
      />

      <Drawer.Screen
        name="Carrinho"
        component={CarrinhoScreen}
      />

      <Drawer.Screen
        name="Pedidos"
        component={PedidosScreen}
      />

      <Drawer.Screen
        name="Perfil"
        component={PerfilScreen}
      />

      <Drawer.Screen
        name="Endereços"
        component={EnderecosScreen}
      />

      <Drawer.Screen
        name="Pagamento"
        component={FormasPagamentoScreen}
      />

      <Drawer.Screen
        name="Ajuda"
        component={AjudaScreen}
      />
    </Drawer.Navigator>
  );
}