import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Buutton} from 'react-native';
import {NavigationContainer} from  '@react-navigation/native'
import {createNativeStackNavigator} from '@react-navigation/native-stack'
import {createDrawerNavigator} from '@react-navigation/drawer'
import Ionicons from '@expo/vector-icons/Ionicons'
import {Provider} from 'react-redux'

import CategoriesScreen from './screens/CategoriesScreen'
import MealsOverviewScreen from './screens/MealsOverviewScreen'
import MealDetailsScreen from './screens/MealDetailsScreen'
import FavoritesScreen from './screens/FavoritesScreen'
// import FavoritesContextProvider from './store/context/favorites-context'
import {store} from './store/redux/store'

/*createNativeStackNavigator is a function We call the function to
create a stack of screen and now stack is an object with two property
where every porperty holds an object that act as a component */
const Stack =createNativeStackNavigator();
const Drawer = createDrawerNavigator();


function DrawerNavigator() {
  return <Drawer.Navigator
        screenOptions = {{
          headerStyle: {backgroundColor: '#cccccc'},
          headerTintColor: "white",
          sceneContainerStyle: {backgroundColor: '#d8d8d8'},
          drawerContentStyle: {backgroundColor: '#cccccc'},
          drawerInactiveTintColor: 'white',
          drawerActiveTintColor: '#6b6969',
          drawerActiveBackgroundColor: '#d8d8d8',
      }}
  >
    <Drawer.Screen name='Categories' component={CategoriesScreen} 
    options={{
      title:'All Categories',
      drawerIcon: ({color, size}) => <Ionicons name='list' color={color} size={size}/>
      }}
      
      />
    <Drawer.Screen name='Favorites' component={FavoritesScreen} 
      options={{
      drawerIcon: ({color, size}) => <Ionicons name='star' color={color} size={size}/>
      }}
    />
  </Drawer.Navigator>
}


export default function App() {
  return (
    <>
    <StatusBar style='dark' />
    {/* <FavoritesContextProvider> */}
    <Provider store={store}>
    <NavigationContainer>
        {/* the Stack.Screen is a component that allow us to 
        register a screen that will be managed by the 
        Stack.Navigator */}
      <Stack.Navigator 
      screenOptions = {{
          headerStyle: {backgroundColor: '#cccccc'},
          headerTintColor: "white",
          contentStyle: {backgroundColor: '#d8d8d8'}
      }}
      >
        <Stack.Screen  
        name="DrawerScreen" 
        component={DrawerNavigator}
        /*the option can receive different values, object 
        like this one or a function like the next option in 
        the object we style the header while on the other
        when we pass a function it recevie an  object with two
        piece of data we used destructing to get  route and 
        navigation which is gotten from react navigation   */
        options ={{
          title:" All Categories",
          headerShown: false,
        }}/>
        <Stack.Screen  
        name="MealsOverview" 
        component={MealsOverviewScreen}
        // options = {({route, navigation}) => {
        //   const catId = route.params.categoryId;
        //   return {
        //     title: catId,
        //   };
        // }}
        />
        <Stack.Screen  
        name="MealDetails" 
        component={MealDetailsScreen}
        // options ={{
        //   headerRight : () => {
        //     return <Button title = 'Tap me'  onPress= {}/>
        //   }
        // }}
        />
      </Stack.Navigator>
    </NavigationContainer>
    {/* </FavoritesContextProvider> */}
    </Provider>
    </>
  );
}

const styles = StyleSheet.create({

});
