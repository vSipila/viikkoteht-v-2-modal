import React, { useState } from 'react';
import { Modal, View, Text, Pressable, StyleSheet, Button } from 'react-native';

export default function App() {
  const [isOpen, setOpen] = useState(false); 

  return (
    <View style={styles.container}>
      {}
      
      <Pressable
        style={styles.button} 
        onPress={() => setOpen(true)}  
      >
        <Text style={styles.buttonText}>Show modal mesage</Text>
      </Pressable>

      {}
      <Modal
        visible={isOpen}  
        onRequestClose={() => setOpen(false)}  
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text>This is modal..</Text>
            <Button 
              title="Close" 
              onPress={() => setOpen(false)}  
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    backgroundColor: 'blue',
    padding: 15,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',  
  },
  modalBox: {
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 10,
  },
});