import { useContext } from "react";
import ProfileScreen from './screens/ProfileScreen';
import RegisterScreen from './screens/RegisterScreen';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import SettingsScreen from './screens/SettingsScreen';

import { userContext, UserProvider } from "./context/userContext";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from "@react-navigation/drawer";

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

function AppNavigation() {
  const { user } = useContext(userContext);
  return (
    <NavigationContainer>
      {
        user ? (
          <Drawer.Navigator>
            <Drawer.Screen
              name="Home"
              component={HomeScreen}
              options={{ headerShown: false }}
            />
            <Drawer.Screen
              name="Profile"
              component={ProfileScreen}
            />
            <Drawer.Screen
              name="Settings"
              component={SettingsScreen}
            />
          </Drawer.Navigator>
        ) : (
          <Stack.Navigator>
            <Stack.Screen name="Login Screen" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Register Screen" component={RegisterScreen} options={{ headerShown: false }} />
          </Stack.Navigator>
        )}
    </NavigationContainer>
  )

}

export default function App() {

  // const [user, setUser] = useState(null);
  // const [listUser, setListUser] = useState([]);
  return (
    <UserProvider>
      <AppNavigation />
    </UserProvider>
  );

}

