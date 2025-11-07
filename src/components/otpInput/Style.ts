import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginTop: 20,
    alignItems: 'center'
  },
  boxWrapper: {
  width: 50,
  height: 55,
  marginHorizontal: 6,
  borderWidth: 2,
  borderRadius: 10,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: 'white',
  shadowColor: '#000',
  elevation: 4,
},
  box: {
    borderWidth: 1,
    borderColor: '#aaa',
    width: 65,
    height: 65,
    marginHorizontal: 6,
    borderRadius: 8,
    fontSize: 22,
    textAlign: 'center'
  },
  input: {
    fontSize: 24,
    textAlign: 'center',
  },
});
