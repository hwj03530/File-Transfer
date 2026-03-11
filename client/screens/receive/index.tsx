import React, { useState, useEffect, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, Linking, Platform } from 'react-native';
import { WebView } from 'react-native-webview';
import { useSafeRouter } from '@/hooks/useSafeRouter';
import { Screen } from '@/components/Screen';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { FontAwesome6 } from '@expo/vector-icons';
import { createStyles } from './styles';

interface FileRecord {
  id: string;
  name: string;
  size: number;
  mimeType: string;
  uploadTime: number;
}

export default function ReceiveScreen() {
  const router = useSafeRouter();
  const styles = createStyles();
  const [pendingFiles, setPendingFiles] = useState<FileRecord[]>([]);
  const [wsConnected, setWsConnected] = useState(false);
  const [showWebView, setShowWebView] = useState(false);
  const webViewRef = useRef<WebView>(null);

  useEffect(() => {
    // 初始获取文件列表
    const fetchInitial = async () => {
      try {
        const response = await fetch(`${process.env.EXPO_PUBLIC_BACKEND_BASE_URL}/api/v1/files/pending`);
        const data = await response.json();
        setPendingFiles(data.files || []);
      } catch (error) {
        console.error('获取文件列表失败:', error);
      }
    };

    fetchInitial();

    // 设置定时刷新
    const interval = setInterval(async () => {
      try {
        const response = await fetch(`${process.env.EXPO_PUBLIC_BACKEND_BASE_URL}/api/v1/files/pending`);
        const data = await response.json();
        setPendingFiles(data.files || []);
      } catch (error) {
        console.error('获取文件列表失败:', error);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleDownload = (file: FileRecord) => {
    const downloadUrl = `${process.env.EXPO_PUBLIC_BACKEND_BASE_URL}/api/v1/files/${file.id}/download`;

    if (Platform.OS === 'web') {
      // Web 平台：直接触发下载
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      // 移动平台：使用 WebView 下载
      setShowWebView(true);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  return (
    <Screen backgroundColor="#F0F0F3" statusBarStyle="dark">
      {/* 顶部导航栏 */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.topBarButton}
          onPress={() => router.back()}
        >
          <FontAwesome6 name="arrow-left" size={18} color="#6C63FF" />
          <ThemedText variant="caption" style={styles.topBarButtonText}>返回</ThemedText>
        </TouchableOpacity>
        <ThemedText variant="h3" style={styles.topBarTitle}>接收文件</ThemedText>
        <View style={styles.topBarPlaceholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedView level="root" style={styles.header}>
          <ThemedText variant="h1" style={styles.title}>接收文件</ThemedText>
          <ThemedText variant="body" style={styles.subtitle}>
            {wsConnected ? '等待接收文件...' : '正在连接...'}
          </ThemedText>
        </ThemedView>

        {/* 连接状态指示器 */}
        <View style={styles.shadowDark}>
          <View style={styles.shadowLight}>
            <View style={styles.statusContainer}>
              <View style={[styles.statusDot, wsConnected && styles.statusDotConnected]} />
              <ThemedText variant="body" style={styles.statusText}>
                {wsConnected ? '已连接' : '未连接'}
              </ThemedText>
            </View>
          </View>
        </View>

        {/* 文件列表 */}
        {pendingFiles.length === 0 ? (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIcon}>
              <FontAwesome6 name="inbox" size={64} color="#B2BEC3" />
            </View>
            <ThemedText variant="body" style={styles.emptyText}>
              暂无待接收的文件
            </ThemedText>
            <ThemedText variant="caption" style={styles.emptySubtext}>
              从手机端发送文件后，这里会显示
            </ThemedText>
          </View>
        ) : (
          pendingFiles.map((file) => (
            <View key={file.id} style={styles.shadowDark}>
              <View style={styles.shadowLight}>
                <View style={styles.fileCard}>
                  <View style={styles.fileIconContainer}>
                    <FontAwesome6 name="file" size={28} color="#6C63FF" />
                  </View>
                  <View style={styles.fileDetails}>
                    <ThemedText variant="body" style={styles.fileName}>{file.name}</ThemedText>
                    <View style={styles.fileMeta}>
                      <FontAwesome6 name="clock" size={12} color="#636E72" />
                      <ThemedText variant="caption" style={styles.fileMetaText}>
                        {formatTime(file.uploadTime)}
                      </ThemedText>
                      <FontAwesome6 name="database" size={12} color="#636E72" style={{ marginLeft: 12 }} />
                      <ThemedText variant="caption" style={styles.fileMetaText}>
                        {formatFileSize(file.size)}
                      </ThemedText>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={styles.downloadButton}
                    onPress={() => handleDownload(file)}
                  >
                    <FontAwesome6 name="download" size={20} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      {/* WebView 用于移动平台下载 */}
      {showWebView && (
        <View style={styles.webViewContainer}>
          <TouchableOpacity
            style={styles.webViewClose}
            onPress={() => setShowWebView(false)}
          >
            <FontAwesome6 name="xmark" size={20} color="#FFFFFF" />
          </TouchableOpacity>
          <WebView
            ref={webViewRef}
            source={{ uri: `${process.env.EXPO_PUBLIC_BACKEND_BASE_URL}/api/v1/files/pending` }}
            onLoad={() => setShowWebView(false)}
          />
        </View>
      )}
    </Screen>
  );
}
