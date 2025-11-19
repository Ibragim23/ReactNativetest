import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  ImageBackground,
  
} from 'react-native';

import { Image } from 'expo-image';




export default function MainScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Шапка */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
      <Image 
            source={require('../../assets/icons/Avatar.png')} 
            style={styles.headerImg}
            contentFit="cover"
          />
              <Text style={styles.headerTitle}>  
                  Charlotte</Text>
              <Image source={require('../../assets/icons/Vector.svg')} style={styles.chevron} contentFit="cover"/>
        </View>
       
        <View style={styles.headerRight}>
          <Image source={require('../../assets/icons/Button.svg')} style={styles.headerButton}/>
        </View>
      </View>

      {/* Навигация */}
      <View style={styles.navRow}>
        <TouchableOpacity style={[styles.navItem]}>
          <Image source={require('../../assets/icons/Earth-2--Streamline-Sharp.svg')} style={styles.navIcon} />
          <Text style={[styles.navText, styles.activeNavText]}>Travel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Image source={require('../../assets/icons/Transfer-Cart--Streamline-Sharp.svg')} style={styles.navIcon} />
          <Text style={styles.navText}>Delivery</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Image source={require('../../assets/icons/Gift-2--Streamline-Sharp.svg')} style={styles.navIcon} />
          <Text style={styles.navText}>Bonuses</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Image source={require('../../assets/icons/Customer-Support-1--Streamline-Sharp.svg')} style={styles.navIcon} />
          <Text style={styles.navText}>Support</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
       
        {/* Карты */}
        <View style={styles.cardsRow}>
          <ImageBackground 
          style={[styles.card]}
          source={require('../../assets/images/12e542a6aadebfc4dcbdb52e898e21919960406c.jpg')}>
            
          <Image
          source={require('../../assets/icons/Exclude.svg')}
          style={styles.cardChip} />
         
          <Text style={styles.cardAmount}>$4,098.12</Text>
          <Text style={styles.cardType}>Debit        •• 4385</Text>
             
          </ImageBackground>
         
          
          <ImageBackground
           source={require('../../assets/images/12e542a6aadebfc4dcbdb52e898e21919960406c.jpg')}
           style={styles.card}>
            
            <Image
          source={require('../../assets/icons/Exclude.svg')}
          style={styles.cardChip} />
             
            <Text style={styles.cardAmount}>$14.71</Text>
            <Text style={styles.cardType}>Virtual          9081</Text>
            
          </ImageBackground>

          <ImageBackground 
          source={require('../../assets/images/Add Card.png')}
          style={styles.cardAdd}
          />

          

        </View>

        {/* Expenses in June */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Expenses in June</Text>
          
          {/* Today */}
          <Text style={styles.timeLabel}>Today</Text>
          <View style={styles.transaction}>
            <View style={styles.transactionLeft}>
              <View style={[styles.transactionIcon, styles.transferIcon]}>
                <Text style={styles.transactionIconText}>👤</Text>
              </View>
              <View>
                <Text style={styles.transactionName}>Matthew Billson</Text>
                <Text style={styles.transactionType}>Money Transfer</Text>
              </View>
            </View>
            <View style={styles.transactionRight}>
              <Text style={[styles.transactionAmount, styles.expenseAmount]}>-$56.19</Text>
              <Text style={styles.transactionTime}>Jun 9, 12:08</Text>
            </View>
          </View>

          {/* Yesterday */}
          <Text style={styles.timeLabel}>Yesterday</Text>
          
          <View style={styles.transaction}>
            <View style={styles.transactionLeft}>
              <View style={[styles.transactionIcon, styles.foodIcon]}>
                <Text style={styles.transactionIconText}>☕</Text>
              </View>
              <View>
                <Text style={styles.transactionName}>Starbucks</Text>
                <Text style={styles.transactionType}>Food</Text>
              </View>
            </View>
            <View style={styles.transactionRight}>
              <Text style={[styles.transactionAmount, styles.expenseAmount]}>-$122.47</Text>
              <Text style={styles.transactionTime}>Jun 8, 19:21</Text>
            </View>
          </View>

          <View style={styles.transaction}>
            <View style={styles.transactionLeft}>
              <View style={[styles.transactionIcon, styles.entertainmentIcon]}>
                <Text style={styles.transactionIconText}>🎬</Text>
              </View>
              <View>
                <Text style={styles.transactionName}>Netflix</Text>
                <Text style={styles.transactionType}>Entertainment</Text>
              </View>
            </View>
            <View style={styles.transactionRight}>
              <Text style={[styles.transactionAmount, styles.expenseAmount]}>-$13.17</Text>
              <Text style={styles.transactionTime}>Jun 8, 08:53</Text>
            </View>
          </View>
        </View>
      </ScrollView>

   
    </View>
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
    paddingVertical: 30,
    backgroundColor: '#060503',
  },
  headerImg: {
      width: 36,
    height: 36,
    alignSelf: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontFamily: 'Inter',
    fontWeight: '500',
    color: '#FFFFFF',
    lineHeight: 100,

  },
   headerLeft: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
    gap: '12',
   },
   headerRight: {
    justifyContent: 'center',
    alignSelf: 'center',
  },
  chevron: {
    width: 8,
    height: 14,
    alignSelf: 'center',
  },
  headerButton: {
    width: 40,
    height: 40,
  },
  navRow: {
    flexDirection: 'row',
    paddingHorizontal: 24,
  
    justifyContent: 'space-between',
  },
  navItem: {
    paddingHorizontal: 16,
    
    borderRadius: 20,
    backgroundColor: 'transparent',
  },
 
  navText: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
  },

  activeNavText: {
    color: '#FFFFFF',
  },
  navIcon: {
    justifyContent: 'center',
    alignSelf: 'center',
    margin: 8,
    width: 24,
    height: 24,
  },
  
  content: {
    flex: 1,
    paddingHorizontal: 24,
    backgroundColor: '#060503',
  },
  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 32,
    marginTop: 35,
   
  },
  card: {
    
    marginHorizontal: 6,
    padding: 12,
    width: 162,
    height: 118,
    justifyContent:'flex-start',
    alignItems: 'flex-start',
    overflow: 'hidden',
    borderRadius: 16,
    
  },
 
  cardAdd: {
    width: 60,
    height: 118,
  }, 

  cardChip: {
    width: 26,
    height: 16,
  },
   
  virtualBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  virtualBadgeText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: '600',
  },

  cardType: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '400',
    fontFamily: 'Inter',
  },
  cardAmount: {
    fontFamily: 'Inter',
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 16,
    marginBottom: 16,
  },


  
  section: {
    marginBottom: 32,
    backgroundColor: '#060503',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 20,
  },
  timeLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 16,
    marginTop: 8,
  },
  transaction: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  transferIcon: {
    backgroundColor: '#E0F2FE',
  },
  foodIcon: {
    backgroundColor: '#FEF3C7',
  },
  entertainmentIcon: {
    backgroundColor: '#FCE7F3',
  },
  transactionIconText: {
    fontSize: 20,
  },
  transactionName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  transactionType: {
    fontSize: 14,
    color: '#666666',
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  expenseAmount: {
    color: '#EF4444',
  },
  transactionTime: {
    fontSize: 12,
    color: '#999999',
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