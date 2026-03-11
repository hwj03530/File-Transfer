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
    topBarPlaceholder: {
      width: 80,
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
    statusContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 8,
    },
    statusDot: {
      width: 12,
      height: 12,
      borderRadius: 6,
      backgroundColor: '#B2BEC3',
      marginRight: 12,
    },
    statusDotConnected: {
      backgroundColor: '#00B894',
    },
    statusText: {
      fontSize: 14,
      fontWeight: '600',
      color: '#636E72',
    },
    emptyContainer: {
      alignItems: 'center',
      paddingVertical: 60,
    },
    emptyIcon: {
      width: 96,
      height: 96,
      borderRadius: 48,
      backgroundColor: '#E8E8EB',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 20,
    },
    emptyText: {
      fontSize: 16,
      fontWeight: '600',
      color: '#636E72',
      marginBottom: 8,
    },
    emptySubtext: {
      fontSize: 13,
      color: '#B2BEC3',
    },
    fileCard: {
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
      marginBottom: 6,
    },
    fileMeta: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    fileMetaText: {
      fontSize: 13,
      color: '#636E72',
      marginLeft: 6,
    },
    downloadButton: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: '#6C63FF',
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: '#6C63FF',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 4,
      ...Platform.select({
        android: {
          elevation: 4,
        },
      }),
    },
    tipCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(255,184,77,0.12)',
      borderRadius: 16,
      padding: 16,
      marginTop: 24,
    },
    tipText: {
      fontSize: 13,
      color: '#FFB84D',
      marginLeft: 12,
      flex: 1,
    },
    webViewContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    webViewClose: {
      position: 'absolute',
      top: 60,
      right: 24,
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: '#6C63FF',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1,
    },
  });
};
