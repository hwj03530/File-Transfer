import { StyleSheet } from 'react-native';
import { Platform } from 'react-native';

export const createStyles = () => {
  return StyleSheet.create({
    scrollContent: {
      flexGrow: 1,
      paddingHorizontal: 24,
      paddingTop: 16,
      paddingBottom: 120,
    },
    topBar: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 24,
      paddingTop: 16,
      paddingBottom: 8,
    },
    topBarTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: '#2D3436',
    },
    topBarButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(108,99,255,0.12)',
      borderRadius: 9999,
      paddingHorizontal: 16,
      paddingVertical: 8,
    },
    topBarButtonText: {
      fontSize: 12,
      fontWeight: '600',
      color: '#6C63FF',
      marginLeft: 6,
    },
    header: {
      marginBottom: 24,
    },
    title: {
      fontSize: 28,
      fontWeight: '800',
      color: '#2D3436',
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 14,
      color: '#636E72',
    },
    shadowDark: {
      shadowColor: '#D1D9E6',
      shadowOffset: { width: 6, height: 6 },
      shadowOpacity: 0.7,
      shadowRadius: 8,
      borderRadius: 24,
      marginBottom: 16,
      ...Platform.select({
        android: {
          elevation: 6,
          backgroundColor: '#F0F0F3',
          borderRadius: 24,
          borderWidth: 0.5,
          borderColor: 'rgba(255,255,255,0.5)',
        },
      }),
    },
    shadowLight: {
      shadowColor: '#FFFFFF',
      shadowOffset: { width: -6, height: -6 },
      shadowOpacity: 0.9,
      shadowRadius: 8,
      backgroundColor: '#F0F0F3',
      borderRadius: 24,
      padding: 20,
      ...Platform.select({
        android: {
          elevation: 0,
          borderWidth: 0,
        },
      }),
    },
    fileInfoContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    fileIconContainer: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: 'rgba(108,99,255,0.12)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    fileDetails: {
      flex: 1,
      marginLeft: 14,
    },
    fileName: {
      fontSize: 16,
      fontWeight: '700',
      color: '#2D3436',
      marginBottom: 4,
    },
    fileSize: {
      fontSize: 13,
      color: '#636E72',
    },
    removeButton: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: 'rgba(255,107,107,0.12)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    selectButton: {
      alignItems: 'center',
      paddingVertical: 20,
    },
    selectButtonIcon: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: 'rgba(108,99,255,0.12)',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 16,
    },
    selectButtonText: {
      fontSize: 16,
      fontWeight: '700',
      color: '#2D3436',
      marginBottom: 8,
    },
    selectButtonSubtext: {
      fontSize: 13,
      color: '#636E72',
      textAlign: 'center',
    },
    progressContainer: {
      alignItems: 'center',
      paddingVertical: 16,
    },
    progressTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: '#636E72',
      marginBottom: 12,
    },
    progressText: {
      fontSize: 32,
      fontWeight: '800',
      color: '#6C63FF',
      marginBottom: 12,
    },
    progressBar: {
      width: '100%',
      height: 8,
      backgroundColor: '#E8E8EB',
      borderRadius: 4,
      overflow: 'hidden',
    },
    progressFill: {
      height: '100%',
      backgroundColor: '#6C63FF',
      borderRadius: 4,
    },
    sendButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#6C63FF',
      borderRadius: 9999,
      paddingVertical: 16,
      paddingHorizontal: 32,
      marginTop: 8,
      shadowColor: '#6C63FF',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.35,
      shadowRadius: 8,
      ...Platform.select({
        android: {
          elevation: 6,
        },
      }),
    },
    sendButtonDisabled: {
      backgroundColor: '#B2BEC3',
      shadowColor: 'transparent',
      ...Platform.select({
        android: {
          elevation: 0,
        },
      }),
    },
    sendButtonText: {
      fontSize: 16,
      fontWeight: '700',
      color: '#FFFFFF',
      marginLeft: 8,
    },
    connectionCard: {
      padding: 16,
    },
    connectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    connectionTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: '#2D3436',
      marginLeft: 10,
    },
    connectionSubtitle: {
      fontSize: 13,
      color: '#636E72',
      marginBottom: 12,
    },
    urlContainer: {
      backgroundColor: 'rgba(108,99,255,0.08)',
      borderRadius: 12,
      padding: 12,
      borderWidth: 1,
      borderColor: 'rgba(108,99,255,0.2)',
    },
    urlText: {
      fontSize: 14,
      fontWeight: '600',
      color: '#6C63FF',
      textAlign: 'center',
    },
  });
};
