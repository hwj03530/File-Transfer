import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, Platform } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { useSafeRouter } from '@/hooks/useSafeRouter';
import { Screen } from '@/components/Screen';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { FontAwesome6 } from '@expo/vector-icons';
import { createStyles } from './styles';
import { createFormDataFile } from '@/utils';
import { getReceiveUrl } from '@/utils/network';

interface SelectedFile {
  uri: string;
  name: string;
  size: number;
  mimeType: string;
}

export default function UploadScreen() {
  const router = useSafeRouter();
  const styles = createStyles();
  const [selectedFile, setSelectedFile] = useState<SelectedFile | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [receiveUrl, setReceiveUrl] = useState('');

  useEffect(() => {
    // 获取接收端连接地址
    const url = getReceiveUrl();
    setReceiveUrl(url);
  }, []);

  const handleSelectFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        setSelectedFile({
          uri: asset.uri,
          name: asset.name,
          size: asset.size || 0,
          mimeType: asset.mimeType || 'application/octet-stream',
        });
      }
    } catch (error) {
      console.error('文件选择失败:', error);
      Alert.alert('错误', '文件选择失败，请重试');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      Alert.alert('提示', '请先选择要传输的文件');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    try {
      const formData = new FormData();
      const file = await createFormDataFile(selectedFile.uri, selectedFile.name, selectedFile.mimeType);
      formData.append('file', file as any);

      const xhr = new XMLHttpRequest();

      xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable) {
          const progress = Math.round((event.loaded / event.total) * 100);
          setUploadProgress(progress);
        }
      });

      xhr.addEventListener('load', () => {
        if (xhr.status === 200) {
          const response = JSON.parse(xhr.responseText);
          Alert.alert('成功', `文件 "${selectedFile.name}" 已发送！`);
          setSelectedFile(null);
          setUploadProgress(0);
        } else {
          throw new Error('上传失败');
        }
        setIsUploading(false);
      });

      xhr.addEventListener('error', () => {
        Alert.alert('错误', '文件上传失败，请重试');
        setIsUploading(false);
        setUploadProgress(0);
      });

      xhr.open('POST', `${process.env.EXPO_PUBLIC_BACKEND_BASE_URL}/api/v1/files/upload`);
      xhr.send(formData);
    } catch (error) {
      console.error('上传失败:', error);
      Alert.alert('错误', '文件上传失败，请重试');
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <Screen backgroundColor="#F0F0F3" statusBarStyle="dark">
      {/* 顶部导航栏 */}
      <View style={styles.topBar}>
        <ThemedText variant="h3" style={styles.topBarTitle}>发送文件</ThemedText>
        <TouchableOpacity
          style={styles.topBarButton}
          onPress={() => router.push('/receive')}
        >
          <FontAwesome6 name="arrow-right-arrow-left" size={18} color="#6C63FF" />
          <ThemedText variant="caption" style={styles.topBarButtonText}>切换到接收</ThemedText>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* 连接信息卡片 */}
        <View style={styles.shadowDark}>
          <View style={styles.shadowLight}>
            <View style={styles.connectionCard}>
              <View style={styles.connectionHeader}>
                <FontAwesome6 name="wifi" size={20} color="#6C63FF" />
                <ThemedText variant="body" style={styles.connectionTitle}>接收端连接地址</ThemedText>
              </View>
              <ThemedText variant="caption" style={styles.connectionSubtitle}>
                其他设备在浏览器中输入以下地址即可接收文件
              </ThemedText>
              <View style={styles.urlContainer}>
                <ThemedText variant="body" style={styles.urlText} selectable>
                  {receiveUrl}
                </ThemedText>
              </View>
            </View>
          </View>
        </View>

        <ThemedView level="root" style={styles.header}>
          <ThemedText variant="h1" style={styles.title}>文件传输</ThemedText>
          <ThemedText variant="body" style={styles.subtitle}>选择文件发送到电脑</ThemedText>
        </ThemedView>

        {/* 文件选择卡片 */}
        <View style={styles.shadowDark}>
          <View style={styles.shadowLight}>
            {selectedFile ? (
              <View style={styles.fileInfoContainer}>
                <View style={styles.fileIconContainer}>
                  <FontAwesome6 name="file" size={32} color="#6C63FF" />
                </View>
                <View style={styles.fileDetails}>
                  <ThemedText variant="body" style={styles.fileName}>{selectedFile.name}</ThemedText>
                  <ThemedText variant="caption" style={styles.fileSize}>
                    {formatFileSize(selectedFile.size)}
                  </ThemedText>
                </View>
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => setSelectedFile(null)}
                >
                  <FontAwesome6 name="xmark" size={20} color="#FF6B6B" />
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity style={styles.selectButton} onPress={handleSelectFile}>
                <View style={styles.selectButtonIcon}>
                  <FontAwesome6 name="plus" size={32} color="#6C63FF" />
                </View>
                <ThemedText variant="body" style={styles.selectButtonText}>选择文件</ThemedText>
                <ThemedText variant="caption" style={styles.selectButtonSubtext}>
                  支持照片、文档等所有文件类型
                </ThemedText>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* 上传进度卡片 */}
        {isUploading && (
          <View style={styles.shadowDark}>
            <View style={styles.shadowLight}>
              <View style={styles.progressContainer}>
                <ThemedText variant="body" style={styles.progressTitle}>
                  正在发送...
                </ThemedText>
                <ThemedText variant="h2" style={styles.progressText}>
                  {uploadProgress}%
                </ThemedText>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: `${uploadProgress}%` }]} />
                </View>
              </View>
            </View>
          </View>
        )}

        {/* 发送按钮 */}
        <TouchableOpacity
          style={[styles.sendButton, (!selectedFile || isUploading) && styles.sendButtonDisabled]}
          onPress={handleUpload}
          disabled={!selectedFile || isUploading}
        >
          <FontAwesome6 name="paper-plane" size={20} color="#FFFFFF" />
          <ThemedText variant="body" style={styles.sendButtonText}>发送文件</ThemedText>
        </TouchableOpacity>
      </ScrollView>
    </Screen>
  );
}
