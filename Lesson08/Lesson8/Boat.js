import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const Boat = ({ name, description, picture }) => {
    return (
        <View style={styles.card}>
            <Image source={picture} style={styles.image} />
            <View style={styles.textContainer}>
                <Text style={styles.boatName}>{name}</Text>
                <Text style={styles.boatDescription}>{description}</Text>

                {/* Optional icon to make it more stylish */}
                <MaterialCommunityIcons name="sail-boat" size={30} color="#1e90ff" style={styles.icon} />
            </View>
        </View>
    );
};

// Styling Section (same pattern as Exercise4)
const styles = StyleSheet.create({
    card: {
        backgroundColor: 'white',
        marginBottom: 20,
        borderRadius: 10,


    },
    image: {
        width: '100%',
        height: 220,
    },
    textContainer: {
        padding: 15,
    },
    boatName: {
        fontSize: 20,

        fontWeight: 'bold',
        color: '#0a3d62',
        marginBottom: 5,
    },
    boatDescription: {
        fontSize: 14,
        color: '#555',
        marginBottom: 10,
    },
    icon: {
        alignSelf: 'flex-end',
    },
});

export default Boat;
