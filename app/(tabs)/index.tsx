import { useState } from 'react';
import { StyleSheet, Text, View } from "react-native";

import CardDisplay from "@/components/CardDisplay";
import Popup from "@/components/Popup";
import { allMatchingBirds, getRandom } from "@/data/birds";

export default function Index() {
    let selectedBirds = getRandom(allMatchingBirds);
    const [currentBirds, setCurrentBirds] = useState(selectedBirds);
    const [currentPair, setCurrentPair] = useState(Array(2).fill(null));
    const [isMatched, setIsMatched] = useState(Array(6).fill(false));
    const [popupTrigger, setPopupTrigger] = useState(false);

  return (
    <>
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
        <Text style={styles.heading}>Bird Matching</Text>
      <Text style={styles.body}>Click a card to reveal the bird.
    {'\n'}You may flip up to two cards at once.
    {'\n'}The cards match if they show the same species.</Text>
    </View>
    <CardDisplay birds={currentBirds} popupTrigger={popupTrigger} setPopupTrigger={setPopupTrigger} currentPair={currentPair} setCurrentPair={setCurrentPair} isMatched={isMatched} setIsMatched={setIsMatched} />
    <Popup popupTrigger={popupTrigger} setPopupTrigger={setPopupTrigger} setCurrentBirds={setCurrentBirds} setCurrentPair={setCurrentPair} setIsMatched={setIsMatched} />
    

   
    </>
  );
}

const styles =  StyleSheet.create({
    heading:{
        fontSize: 40,
        fontWeight: 'bold',
        marginTop: 20,
    },
    body:{
        textAlign: 'center',
        lineHeight: 20,
        margin: 10,
    },

});
