import { FlatList, StyleSheet } from 'react-native';

import React, { useEffect } from 'react';
import FlipCard from './FlipCard';


export default function CardDisplay({birds, popupTrigger, setPopupTrigger, currentPair, setCurrentPair,isMatched, setIsMatched}){
    

    function handlePress(b){
        let id= b.id;

        if(currentPair[0]===null){
            setCurrentPair([id,null]);

        }else if(currentPair[0]!==null && currentPair[1]==null && id!==currentPair[0]){
            const newPair = currentPair.slice();
            newPair[1] = id;
            setCurrentPair(newPair);
        }
        console.log(isMatched);
    }

    useEffect(()=>{
        if(!currentPair.includes(null)){
            if(birds[currentPair[0]].name === birds[currentPair[1]].name){
                const newIsMatched = isMatched.slice();
                newIsMatched[currentPair[0]] = true;
                newIsMatched[currentPair[1]] = true;
                setTimeout(()=>{setIsMatched(newIsMatched);},1000);

            }
            setTimeout(()=>{setCurrentPair([null,null]);},1000);
        }
    },[currentPair]);

     if(!(isMatched.includes(false))){
      setTimeout(()=>{setPopupTrigger(true);},1000);
        }


    return(
        <>
            <FlatList 
            data={birds}
            contentContainerStyle={styles.cardContainer}
            horizontal={false}
            numColumns={2}
            
            renderItem = {({item})=>(
                <FlipCard
                    bird={item}
                    revealed ={currentPair.includes(item.id)}
                    matched={isMatched[item.id]}
                    handlePress={()=>handlePress(item)}
                    />
            )} />
        </>
    );
}

const styles = StyleSheet.create({
    cardContainer:{
        alignItems: 'center',
        justifyContent: 'center',
    },
});