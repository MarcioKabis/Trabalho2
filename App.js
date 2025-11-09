import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';


export default function App() {
  const [valor1, setValor1] = useState('');
  const [valor2, setValor2] = useState('');
  const [resultado, setResultado] = useState('');

  // Permite números positivos, negativos e decimais (com ponto ou vírgula)
  const regexNumero = /^-?\d*([.,]?\d*)?$/;

  const handleChangeNumero1 = (text) => {
    if (regexNumero.test(text)) setValor1(text);
  };

  const handleChangeNumero2 = (text) => {
    if (regexNumero.test(text)) setValor2(text);
  };

  // Função auxiliar para converter o texto em número corretamente
  const parseNumero = (valor) => {
    if (valor === '' || valor === '-' || valor === '.' || valor === ',') return 0;
    return parseFloat(valor.replace(',', '.'));
  };

  const somar = () => {
    const result = parseNumero(valor1) + parseNumero(valor2);
    const r = result.toFixed(2)
    setResultado(r.toString().replace('.', ','));
  };

  const subtrair = () => {
    const result = parseNumero(valor1) - parseNumero(valor2);
     const r = result.toFixed(2)
    setResultado(r.toString().replace('.', ','));
  };

  const dividir = () => {
    const num2 = parseNumero(valor2);
    if (num2 !== 0) {
      const result = parseNumero(valor1) / num2;
      setResultado(result.toFixed(2).replace('.', ','));
    } else {
      setResultado('Não existe divisão por 0');
    }
  };

  const multiplicar = () => {
    const result = parseNumero(valor1) * parseNumero(valor2);
     const r = result.toFixed(2)
    setResultado(r.toString().replace('.', ','));
  };

  return (
    <View style={styles.container}>
      <View style={styles.cx}>
        <TextInput
          style={styles.input}
          placeholder="Digite o valor da primeira parcela"
          keyboardType="numeric"
          value={valor1}
          onChangeText={handleChangeNumero1}
        />

        <TextInput
          style={styles.input}
          placeholder="Digite o valor da segunda parcela"
          keyboardType="numeric"
          value={valor2}
          onChangeText={handleChangeNumero2}
        />

        <View style={styles.butao}>
          <TouchableOpacity style={styles.btn} onPress={somar}>
            <Ionicons name="add-outline" size={25} color={'black'}/>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btn} onPress={subtrair}>
            <Ionicons name="remove-outline" size={25} color={'black'}/>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btn} onPress={dividir}>
            <Ionicons name="pencil-outline" size={25} color={'black'}/>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btn} onPress={multiplicar}>
             <Ionicons name="close-outline" size={25} color={'black'}/>
          </TouchableOpacity>
        </View>

        <Text style={{ fontSize: 18, marginTop: 10 }}>{resultado}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5ededff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1,
    width: '60%',
    padding: 5,
    margin: 5,
    backgroundColor: '#fff',
    height: 35,
    textAlign: 'center',
    borderRadius: 5,
  },
  butao: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 10,
  },
  btn: {
    backgroundColor: '#0078FF',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    margin: 5,
    width: '40%',
  },
  cx: {
    width: '80%',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#daedeeff',
  },
});
