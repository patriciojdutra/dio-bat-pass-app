import { View, Text, Image } from 'react-native'
import styles from './Styles'

export default function BatLogo() {
    const logo = require('../../../assets/bat-logo.png')

    return (
        <>
            <Text style={styles.title}>
                BAT PASS GENERATOR
            </Text>
            <Image
                source={logo}
                style={styles.image}
            />
        </>
    );
}