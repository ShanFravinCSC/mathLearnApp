import React from 'react';
import { View, StyleSheet, Text } from 'react-native';

const ProgressBar = ({ progress }) => {
  return (
    <View style={styles.container}>
      <View style={styles.progressBar}>
        <View style={[styles.progress, { width: `${progress * 100}%` }]} />
      </View>
      <Text style={styles.progressText}>{Math.round(progress * 100)}%</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 120
  },
  progressBar: {
    height: 6,
    flex: 1,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    overflow: 'hidden',
    marginRight: 8
  },
  progress: {
    height: '100%',
    backgroundColor: '#6200ee',
    borderRadius: 3
  },
  progressText: {
    fontSize: 12,
    color: '#6200ee'
  }
});

export default ProgressBar;