import React from 'react'
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Switch,
} from 'react-native'
import Ionicons from '@react-native-vector-icons/ionicons'
import { useTheme } from '../Context/ThemeContext'

const MenuItem = ({ icon, title, subtitle,styles }: any) => (
  <View style={styles.menuRow}>
    <View style={styles.menuLeft}>
      <Ionicons name={icon} size={18} color="#2563EB" />
      <View style={styles.menuLabelWrap}>
        <Text style={styles.menuTitle}>{title}</Text>
        <Text style={styles.menuSubtitle}>{subtitle}</Text>
      </View>
    </View>
    <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
  </View>
)

const Divider = ({styles}:any) => <View style={styles.dividerSmall} />


const ProfileScreen = () => {
  const {toggleTheme, mode,theme} = useTheme();
  const styles = useStyles(theme);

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
          styles={styles}
        />
        <Divider styles={styles} />

        <MenuItem
          icon="location-outline"
          title="Saved Addresses"
          subtitle="2 addresses"
          styles={styles}
        />
      </View>

      {/* Settings Card */}
      <View style={styles.card}>
        <View style={styles.settingRow}>
          <View style={styles.settingLeft}>
            <Ionicons name={mode === 'light' ? 'sunny-outline' : 'moon-outline'} size={18} color="#2563EB" />
            <View>
              <Text style={styles.menuTitle}>Dark Mode</Text>
              <Text style={styles.menuSubtitle}>
                {mode === 'light' ? 'Light' : 'Dark'}
              </Text>
            </View>
          </View>
          <Switch
            value={mode==='dark'}
            onValueChange={toggleTheme}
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

const useStyles = (theme:any)=>{
  return StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.background,
    paddingHorizontal: 18,
    paddingTop: 24,
  },

  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: theme.text,
  },

  divider: {
    marginTop: 12,
    height: 1,
    backgroundColor: theme.borderColor,
  },

  /* Cards */
  card: {
    backgroundColor: theme.cardBackground,
    borderWidth: 1,
    borderColor: theme.borderColor,
    borderRadius: 12,
    padding: 14,
    marginTop: 14,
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
    color: theme.text,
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
  menuLabelWrap: {
    marginLeft: 10,
  },

  menuTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.text,
  },

  menuSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },

  dividerSmall: {
    height: 1,
    backgroundColor: theme.borderColor,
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
})}


export default ProfileScreen
