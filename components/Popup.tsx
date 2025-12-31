import { allMatchingBirds, getRandom } from '@/data/birds';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function Popup({popupTrigger, setPopupTrigger, setCurrentBirds, setCurrentPair, setIsMatched}){
    if(popupTrigger){
        return(
            <View style={[styles.popup,StyleSheet.absoluteFill]}>
                <View style={styles.popupInner}>
                    <Text style={styles.winText}>You win!</Text>
                    <Pressable 
                    style={styles.newGame}
                    onPress={()=>{
                        setPopupTrigger(false);
                        setCurrentPair([null,null]);
                        let newSelectedBirds = getRandom(allMatchingBirds);
                        setCurrentBirds(newSelectedBirds);
                        setIsMatched(Array(6).fill(false));
                    }}><Text style={{fontSize: 15, textAlign: 'center',}}>Start New Game</Text></Pressable>
                </View>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    popup:{
        position: 'absolute',
        backgroundColor: 'rgba(255,255,255,0.85)',
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    popupInner:{
        position: 'relative',
        padding: 32,
        width: 250,
        height: 150,
        borderColor: 'grey',
        borderWidth: 2,
        borderRadius: 10,
        backgroundColor: 'bisque',
        textAlign: 'center',
        justifyContent: 'center',
        alignItems: 'center',
    },
    winText:{
        fontSize: 30, 
        textAlign: 'center',
        flex: 3,
    },
    newGame:{
        width: 'auto',
        height: 'auto',
        borderRadius:7,
        flex: 1,
        padding: 7,
        justifyContent: 'center',
        borderColor: 'black',
        backgroundColor: 'white',
    }
});