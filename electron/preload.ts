import { contextBridge } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  appName: 'Barangay Demo'
})
