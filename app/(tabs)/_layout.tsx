import { Tabs } from "expo-router";

export default function TabLayout(){
    
    return (
    <Tabs>
      <Tabs.Screen name="index" options={{title:'Play'}} />
      <Tabs.Screen name="about" options={{title:'About'}} />

    </Tabs>);
    
}