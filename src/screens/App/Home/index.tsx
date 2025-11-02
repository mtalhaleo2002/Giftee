import React, { useState } from 'react';
import { Button, Text, TouchableOpacity } from 'react-native';
import StatusBarComponent from '../../../components/global/StatusBarComponent';
import useStyles from './style';
import { AppStackScreen } from '../../../types/navigation.types';
import useScreenLoader from '../../../hooks/useScreenLoader';
import AlertComponent from '../../../components/global/AlertComponent';

const HomeScreen: React.FC<AppStackScreen<'Home'>> = ({ navigation }) => {
  const { styles, theme } = useStyles();
  const [modalOpen, modalClose] = useState(false);

  function HandleClicked() {
    modalClose(!modalOpen);
  }
  return (
    <>
      <StatusBarComponent backgroundColor={theme.colors.BACKGROUND} />
      <Text style={styles.txt1}>Home</Text>
      <AlertComponent
        onOkPress={() => {}}
        onCancelPress={HandleClicked}
        visible={modalOpen}
        okText="On Scene hai"
      />
      <Button onPress={HandleClicked} title="Open Alert" />
    </>
  );
};

export default HomeScreen;
