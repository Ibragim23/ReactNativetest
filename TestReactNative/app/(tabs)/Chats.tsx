import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';

// Иконки
const HomeIcon = ({ active }: { active?: boolean }) => (
  <Text style={[styles.icon, active && styles.activeIcon]}>🏠</Text>
);
const PaymentsIcon = ({ active }: { active?: boolean }) => (
  <Text style={[styles.icon, active && styles.activeIcon]}>💳</Text>
);
const HistoryIcon = ({ active }: { active?: boolean }) => (
  <Text style={[styles.icon, active && styles.activeIcon]}>📊</Text>
);
const AnalyticsIcon = ({ active }: { active?: boolean }) => (
  <Text style={[styles.icon, active && styles.activeIcon]}>📈</Text>
);
const ChatsIcon = ({ active }: { active?: boolean }) => (
  <Text style={[styles.icon, active && styles.activeIcon]}>💬</Text>
);

export default function NotificationsScreen() {
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'Payments', 'System', 'Delivery', 'Travel'];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Шапка */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      {/* Табы */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        style={styles.tabsContainer}
        contentContainerStyle={styles.tabsContent}
      >
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* TODAY */}
        <Text style={styles.dateHeader}>TODAY, 17 JUNE</Text>
        
        <View style={[styles.notification, styles.paymentNotification]}>
          <View style={styles.notificationHeader}>
            <View style={styles.notificationIcon}>
              <Text style={styles.notificationIconText}>💰</Text>
            </View>
            <View style={styles.notificationTitleContainer}>
              <Text style={styles.notificationTitle}>Received from Anna + $110</Text>
              <Text style={styles.notificationSubtitle}>Debit •• 4385 $4,098.12</Text>
            </View>
          </View>
          <Text style={styles.notificationTime}>17 June 2025, 17:49 · Payments</Text>
        </View>

        {/* YESTERDAY */}
        <Text style={styles.dateHeader}>YESTERDAY, 16 JUNE</Text>
        
        <View style={[styles.notification, styles.travelNotification]}>
          <View style={styles.notificationHeader}>
            <View style={styles.notificationIcon}>
              <Text style={styles.notificationIconText}>✈️</Text>
            </View>
            <View style={styles.notificationTitleContainer}>
              <Text style={styles.notificationTitle}>See our limited offer!</Text>
              <Text style={styles.notificationDescription}>
                Would you like to visit new countries?{'\n'}Maybe it's your time!
              </Text>
            </View>
          </View>
          <Text style={styles.notificationTime}>16 June 2025, 23:08 · Travel</Text>
        </View>

        <View style={[styles.notification, styles.paymentNotification]}>
          <View style={styles.notificationHeader}>
            <View style={styles.notificationIcon}>
              <Text style={styles.notificationIconText}>💸</Text>
            </View>
            <View style={styles.notificationTitleContainer}>
              <Text style={styles.notificationTitle}>Sent to •• 2041 - $14.62</Text>
              <Text style={styles.notificationSubtitle}>Debit •• 4385 $3,987.5</Text>
            </View>
          </View>
          <Text style={styles.notificationTime}>16 June 2025, 06:18 · Payments</Text>
        </View>

        {/* 24 MARCH */}
        <Text style={styles.dateHeader}>24 MARCH, 2025</Text>
        
        <View style={[styles.notification, styles.securityNotification]}>
          <View style={styles.notificationHeader}>
            <View style={styles.notificationIcon}>
              <Text style={styles.notificationIconText}>🔒</Text>
            </View>
            <View style={styles.notificationTitleContainer}>
              <Text style={styles.notificationTitle}>New login into account</Text>
              <Text style={styles.notificationDescription}>
                You have logged in from a new location:{'\n'}
                iOS 26.0.1 · 109.255.84.7 · Spain
              </Text>
            </View>
          </View>
          <Text style={styles.notificationTime}>24 March 2025, 15:44 · Security</Text>
        </View>
      </ScrollView>

      {/* Нижняя навигация */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navButton} onPress={() => router.push('/tabs/')}>
          <HomeIcon />
          <Text style={styles.navButtonText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton}>
          <PaymentsIcon active />
          <Text style={[styles.navButtonText, styles.activeNavButtonText]}>Payments</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton}>
          <HistoryIcon />
          <Text style={styles.navButtonText}>History</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton}>
          <AnalyticsIcon />
          <Text style={styles.navButtonText}>Analytics</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton}>
          <ChatsIcon />
          <Text style={styles.navButtonText}>Chats</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#060503',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: '#060503',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  tabsContainer: {
    backgroundColor: '#060503',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  tabsContent: {
    paddingHorizontal: 20,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: 'transparent',
  },
  activeTab: {
    backgroundColor: '#6366F1',
  },
  tabText: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    backgroundColor: '#060503',
  },
  dateHeader: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
    marginTop: 24,
    marginBottom: 12,
    paddingLeft: 8,
  },
  notification: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  paymentNotification: {
    borderLeftWidth: 4,
    borderLeftColor: '#10B981',
  },
  travelNotification: {
    borderLeftWidth: 4,
    borderLeftColor: '#6366F1',
  },
  securityNotification: {
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  notificationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notificationIconText: {
    fontSize: 18,
  },
  notificationTitleContainer: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  notificationSubtitle: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 4,
  },
  notificationDescription: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
    marginBottom: 4,
  },
  notificationTime: {
    fontSize: 12,
    color: '#999999',
    fontWeight: '500',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 4,
  },
  navButton: {
    alignItems: 'center',
    flex: 1,
    paddingVertical: 8,
  },
  navButtonText: {
    fontSize: 12,
    color: '#666666',
    marginTop: 6,
    fontWeight: '500',
  },
  activeNavButtonText: {
    color: '#6366F1',
    fontWeight: '600',
  },
  icon: {
    fontSize: 22,
    opacity: 0.7,
  },
  activeIcon: {
    opacity: 1,
  },
});
