import { Image, ImageSourcePropType, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
    interpolate,
    useAnimatedStyle,
    withTiming
} from 'react-native-reanimated';

const birdImages: Record<string, ImageSourcePropType>={
    'Northern Cardinal-AF': require('../assets/images/Northern Cardinal-AF.png'),
    'Northern Cardinal-AM': require('../assets/images/Northern Cardinal-AM.png'),
    'Wood Duck-AF': require('../assets/images/Wood Duck-AF.png'),
    'Wood Duck-AM': require('../assets/images/Wood Duck-AM.png'),
    'Mallard-AF': require('../assets/images/Mallard-AF.png'),
    'Mallard-AM': require('../assets/images/Mallard-AM.png'),
    'Ruddy Duck-AF-J': require('../assets/images/Ruddy Duck-AF-J.png'),
    'Ruddy Duck-AM': require('../assets/images/Ruddy Duck-AM.png'),
    'Mandarin Duck-AF': require('../assets/images/Mandarin Duck-AF.png'),
    'Mandarin Duck-AM': require('../assets/images/Mandarin Duck-AM.png'),
    'Eastern Bluebird-AF': require('../assets/images/Eastern Bluebird-AF.png'),
    'Eastern Bluebird-AM': require('../assets/images/Eastern Bluebird-AM.png'),
    'Indigo Bunting-AF-J': require('../assets/images/Indigo Bunting-AF-J.png'),
    'Indigo Bunting-AM': require('../assets/images/Indigo Bunting-AM.png'),
    'Red-bellied Woodpecker-AF': require('../assets/images/Red-bellied Woodpecker-AF.png'),
    'Red-bellied Woodpecker-AM': require('../assets/images/Red-bellied Woodpecker-AM.png'),
    'Summer Tanager-AF': require('../assets/images/Summer Tanager-AF.png'),
    'Summer Tanager-AM': require('../assets/images/Summer Tanager-AM.png'),
};

const birdTypes: Record<string, string>={
    'AF': 'Adult Female',
    'AM': 'Adult Male',
    'AF-J': 'Adult Female/Juvenile',
};

export default function FlipCard ({
    bird,
    duration = 500, 
    handlePress,
    revealed,
    matched,
    }){


const regularCardAnimatedStyle = useAnimatedStyle(()=>{
    const spinValue = interpolate(Number(revealed),[0,1],[0,180]);
    
    const rotateValue = withTiming(`${spinValue}deg`,{duration});

    return{
        transform:[
            {perspective: 1000},
            {rotateY:rotateValue},
        ],
    };

});

const flippedCardAnimatedStyle = useAnimatedStyle(()=>{
    const spinValue = interpolate(Number(revealed),[0,1],[180,360]);
    
    const rotateValue = withTiming(`${spinValue}deg`,{duration});

    return{
        transform:[
            {perspective: 1000},
            {rotateY: rotateValue},
        ]
    }
});

const matchedCard = (<>
    <View style={styles.cardOuter}>
        <View style={[styles.card, styles.matchedCard]}>
            <Image style={styles.checkmark} source={require("../assets/images/checkmark.png")} />
        </View>
      </View>
    </>);

if(matched){
    return(
        matchedCard
    );
}else{
    return(
    <Pressable onPress={handlePress}>
    <View style={styles.cardOuter}>
        <Animated.View
        style={[styles.card, flipCardStyles.regularCard, regularCardAnimatedStyle]}>
            <Image style={styles.birdImage} source={birdImages[bird.name+'-'+bird.type]} />
        </Animated.View>
        <Animated.View
        style={[styles.card, flipCardStyles.flippedCard, flippedContentStyles.card, flippedCardAnimatedStyle]}>
            <Text style={styles.birdName}>{bird.name}</Text>
            <Text style={styles.birdType}>{birdTypes[bird.type]}</Text>
        </Animated.View>
    </View>
    </Pressable>
);
}

};


 const flipCardStyles = StyleSheet.create({
        regularCard:{
            position: 'absolute',
            zIndex: 1,
        },
        flippedCard:{
            position: 'absolute',
            zIndex: 2,
        },
        
    });

const styles= StyleSheet.create({
    cardOuter:{
        width: 150,
        height: 120,
        margin: 10,
        textAlign: 'center',
        borderRadius: 10,
        justifyContent: 'center',
        alignContent: 'center',
    },
    card:{
        width: 150,
        height: 120,
        borderRadius: 10,
        textAlign: 'center',
        backgroundColor: '#b2edff',
        backfaceVisibility: 'hidden',
        justifyContent: 'center',
        alignContent: 'center',
    },
    birdName:{
        textAlign: 'center',
        fontSize: 20,
        fontWeight: 'bold',
        padding: 5,
    },
    birdType:{
        textAlign: 'center',
        padding: 5,

    },
    matchedCard:{
        backgroundColor: '#FED16A', 
        borderRadius: 10,
        borderWidth: 4,
        borderColor: 'green',
    },
    birdImage:{
        width: '100%',
        height: '100%',
        borderRadius: 10,
        borderWidth: 2,

        resizeMode: 'cover',
    },
    checkmark:{
        width: 80,
        height: 80,
        margin: 'auto',
    },
});


const flippedContentStyles = StyleSheet.create({
  card: {
    backgroundColor: '#baeee5',
    borderRadius: 10,
    borderWidth: 2,

    justifyContent: 'center',
    alignItems: 'center',
  },
});