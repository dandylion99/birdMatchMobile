import { StyleSheet, Text, View } from "react-native";


export default function About() {
    
  return (
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={styles.body}>This app brings an interactive experience to learn about bird's sexual dimorphism, when males and females of the same species look different, usually with males being brighter and flashier to attract mates, while females are duller for camouflage while nesting.</Text>
      <Text style={styles.quote}>"...Recent studies show that the dimorphism is linked to migration. More than three-quaters od migratory species are dimorphic, while over three-quaters of sedentary sepcies are not."
        
        {'\n'}(What It's Like to Be a Bird, David Allen Sibley, p.186)
      </Text>
    </View>
  );
}

//const text = "{'\n'}In sedentary populations pairs remian together on a small territory all year and usually share the work of defending that territory and raising young.
//{'\n'}With migration, sexual roles diverge. Males arrive on the breeding grounds first and establish a territory, females come a few days later and select a mate. The most attractive males are more likely to be chosen, and more quickly, which drives the evolution of more showy plumage. 
//{'\n'}As the female's responsibilities shift away from territorial defense into the work of raising a family, drabber plumage is an advantage. It provides better camouflage and is less costly to produce, leaving her with more resources for the combined demands of migrating and producuing eggs.".


const styles = StyleSheet.create({
    body: {
        margin: 30,
        fontSize: 20,
        lineHeight: 25,
    },
    quote:{
        margin: 30,
        fontSize: 20,
        lineHeight: 25,
        fontStyle: 'italic',
    }
});