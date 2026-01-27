import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { generateQRCode } from './qrcodeApi';
const RegistrationScreen = () => {
  const [name, setName] = useState('');
  const [hkid, setHkid] = useState('');
  const [policyNum, setPolicyNum] = useState('');

  // 验证逻辑：检查必填项和香港身份证格式
  const handleVerify = async () => {
    // 1. 必填项检查 [cite: 76, 123]
    if (!name || !hkid || !policyNum) {
      Alert.alert('提示', '请完整填写所有信息');
      return;
    }

    // 2. 香港身份证简单格式验证 (正则：1个字母 + 6个数字 + 括号校验位) [cite: 240, 244]
    const hkidRegex = /^[A-Z]{1,2}[0-9]{6}\([0-9A]\)$/;
    if (!hkidRegex.test(hkid.toUpperCase())) {
      Alert.alert('输入错误', '请输入有效的香港身份证号码，例如: A123456(7)');
      return;
    }

    // 3. 准备调用 API
    console.log('正在验证保单...', { name, hkid, policyNum });
    Alert.alert('验证中', '正在通过 HKEdge API 校验保单并生成二维码...');
    try {
      // 插入您的代码逻辑
      const qrData = await generateQRCode({
        patient_id: hkid,      // 使用用户输入的身份证
        hospital_id: 'H001',   // 示例医院ID
        client_id: 'YOUR_CLIENT_ID',
        client_secret: 'YOUR_SECRET',
        request_id: 'req_' + Date.now(),
        timestamp: Date.now(),
        nonce: Math.random().toString(36).substring(7),
      });

      console.log('QR Image URL:', qrData.qr_image_url);
      Alert.alert('生成成功', `二维码已生成: ${qrData.qr_image_url}`);

    } catch (err) {
      console.error(err);
      Alert.alert('生成失败', '请检查网络或参数');
    }
  };
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>個人信息</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>中文姓名</Text>
        <TextInput
          style={styles.input}
          placeholder="请输入姓名"
          value={name}
          onChangeText={setName}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>香港身份證</Text>
        <TextInput
          style={styles.input}
          placeholder="例如: A123456(7)"
          value={hkid}
          onChangeText={(text) => setHkid(text.toUpperCase())} // 自动转大写
        />
      </View>

      <Text style={styles.header}>保險信息</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>保單號碼</Text>
        <TextInput
          style={styles.input}
          placeholder="请输入保单号"
          value={policyNum}
          onChangeText={setPolicyNum}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleVerify}>
        <Text style={styles.buttonText}>確認並驗證保單</Text>
      </TouchableOpacity>

      {/* 隐私协议声明 [cite: 253, 256] */}
      <Text style={styles.privacyNote}>
        点击确认即代表同意前海跨境协议。上述信息将基于您与保险公司的约定进行使用。
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  header: { fontSize: 18, fontWeight: 'bold', marginVertical: 15, color: '#333' },
  inputGroup: { marginBottom: 15 },
  label: { fontSize: 14, color: '#666', marginBottom: 5 },
  input: { borderBottomWidth: 1, borderBottomColor: '#ccc', paddingVertical: 8, fontSize: 16 },
  button: { backgroundColor: '#007AFF', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 30 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  privacyNote: { marginTop: 15, fontSize: 12, color: '#999', textAlign: 'center', lineHeight: 18 }
});

export default RegistrationScreen;