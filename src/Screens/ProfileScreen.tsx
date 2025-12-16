import React, { useState } from 'react'
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Switch,
} from 'react-native'
import Ionicons from '@react-native-vector-icons/ionicons'

const MenuItem = ({ icon, title, subtitle }: any) => (
  <View style={styles.menuRow}>
    <View style={styles.menuLeft}>
      <Ionicons name={icon} size={18} color="#2563EB" />
      <View style={{ marginLeft: 10 }}>
        <Text style={styles.menuTitle}>{title}</Text>
        <Text style={styles.menuSubtitle}>{subtitle}</Text>
      </View>
    </View>
    <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
  </View>
)

const Divider = () => <View style={styles.dividerSmall} />


const ProfileScreen = () => {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <View style={styles.screen}>
      {/* Header */}
      <Text style={styles.heading}>Profile</Text>
      <View style={styles.divider} />

      {/* User Card */}
      <View style={styles.card}>
        <View style={styles.userRow}>
          <View style={styles.avatar}>
            <Ionicons name="person-outline" size={22} color="#2563EB" />
          </View>
          <View>
            <Text style={styles.userName}>John Doe</Text>
            <Text style={styles.userEmail}>john.doe@example.com</Text>
          </View>
        </View>
      </View>

      {/* Menu Card */}
      <View style={styles.card}>
        <MenuItem
          icon="cube-outline"
          title="My Orders"
          subtitle="5 active orders"
        />
        <Divider />

        <MenuItem
          icon="location-outline"
          title="Saved Addresses"
          subtitle="2 addresses"
        />
      </View>

      {/* Settings Card */}
      <View style={styles.card}>
        <View style={styles.settingRow}>
          <View style={styles.settingLeft}>
            <Ionicons name="sunny-outline" size={18} color="#2563EB" />
            <View>
              <Text style={styles.menuTitle}>Dark Mode</Text>
              <Text style={styles.menuSubtitle}>
                {darkMode ? 'Enabled' : 'Disabled'}
              </Text>
            </View>
          </View>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: '#E5E7EB', true: '#2563EB' }}
            thumbColor="#fff"
          />
        </View>
      </View>

      {/* Logout */}
      <View style={styles.card}>
        <TouchableOpacity style={styles.logoutRow}>
          <Ionicons name="log-out-outline" size={18} color="#EF4444" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 18,
    paddingTop: 24,
  },

  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111',
  },

  divider: {
    marginTop: 12,
    height: 1,
    backgroundColor: '#E5E7EB',
  },

  /* Cards */
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginTop: 14,

    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  /* User */
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  userName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111',
  },

  userEmail: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },

  /* Menu */
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },

  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  menuTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111',
  },

  menuSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },

  dividerSmall: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 8,
  },

  /* Settings */
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  /* Logout */
  logoutRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoutText: {
    marginLeft: 6,
    fontSize: 15,
    fontWeight: '600',
    color: '#EF4444',
  },
})


export default ProfileScreen
