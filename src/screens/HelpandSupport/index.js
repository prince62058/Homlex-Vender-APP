import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import AppHeader from '../../component/AppHeader'
import styles from './styles'

const HelpandSupport = () => {
    return (
        <View style={styles.maincontainer}>
            <AppHeader title="Help & Support" />
            <ScrollView showsVerticalScrollIndicator={false} >
                <View style={styles.innercontainer}>
                    <Text style={styles.textcondition}>
                        Lorem ipsum dolor sit amet,
                        consectetur adipiscing elit.
                        Maecenas fringilla interdum lacus,
                        sed blandit felis porta quis. Lorem ipsum dolor sit amet,
                        consectetur adipiscing elit. Mauris varius enim a libero rhoncus,
                        eget euismod purus cursus. Integer sed augue mattis, interdum elit sit amet,
                        sollicitudin ipsum. Phasellus tellus eros, aliquam vel felis vitae, porttitor
                        vulputate risus. Ut justo nunc, dignissim sit amet odio vitae, posuere blandit ante.
                        Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
                        Aenean porta ex purus, quis venenatis turpis euismod in.

                    </Text>
                    <Text style={styles.textcondition}>
                        Lorem ipsum dolor sit amet,
                        consectetur adipiscing elit.
                        Maecenas fringilla interdum lacus,
                        sed blandit felis porta quis. Lorem ipsum dolor sit amet,
                        consectetur adipiscing elit. Mauris varius enim a libero rhoncus,
                        eget euismod purus cursus. Integer sed augue mattis, interdum elit sit amet,
                        sollicitudin ipsum. Phasellus tellus eros, aliquam vel felis vitae, porttitor
                        vulputate risus. Ut justo nunc, dignissim sit amet odio vitae, posuere blandit ante.
                        Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
                        Aenean porta ex purus, quis venenatis turpis euismod in.

                    </Text>
                    <Text style={styles.textcondition}>
                        Lorem ipsum dolor sit amet,
                        consectetur adipiscing elit.
                        Maecenas fringilla interdum lacus,
                        sed blandit felis porta quis. Lorem ipsum dolor sit amet,
                        consectetur adipiscing elit. Mauris varius enim a libero rhoncus,
                        eget euismod purus cursus. Integer sed augue mattis, interdum elit sit amet,
                        sollicitudin ipsum. Phasellus tellus eros, aliquam vel felis vitae, porttitor
                        vulputate risus. Ut justo nunc, dignissim sit amet odio vitae, posuere blandit ante.
                        Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
                        Aenean porta ex purus, quis venenatis turpis euismod in.

                    </Text>

                </View>
            </ScrollView>
        </View>
    )
}

export default HelpandSupport