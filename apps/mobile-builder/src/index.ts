import express from 'express';
import QRCode from 'qrcode';
import { ProjectPlan } from '@forge/shared';

const app = express();
app.use(express.json());

const PORT = 8080;

interface MobileBuildRequest {
  projectId: string;
  plan: ProjectPlan;
}

// Generate Expo App Scaffolder Logic
@app.post('/api/v1/build-mobile')
async function buildMobile(req: express.Request, res: express.Response) {
  const { projectId, plan } = req.body as MobileBuildRequest;
  if (!projectId || !plan) {
    return res.status(400).json({ error: 'Missing projectId or system plan schema' });
  }

  // High-fidelity scaffolding files representing Expo/React Native components
  const appTsx = `
    import React from 'react';
    import { StyleSheet, Text, View, SafeAreaView, ScrollView } from 'react-native';
    
    export default function App() {
      return (
        <SafeAreaView style={styles.container}>
          <ScrollView contentContainerStyle={styles.scroll}>
            <Text style={styles.title}>📱 Generated Client App</Text>
            <Text style={styles.subtitle}>Project Idea: "${plan.idea}"</Text>
            <View style={styles.featureBox}>
              <Text style={styles.featureTitle}>Features Enabled:</Text>
              ${plan.features.map(f => `* ${f}`).join('\n')}
            </View>
          </ScrollView>
        </SafeAreaView>
      );
    }

    const styles = StyleSheet.create({
      container: { flex: 1, backgroundColor: '#09090b', padding: 20 },
      scroll: { alignItems: 'center', paddingTop: 40 },
      title: { fontSize: 24, fontWeight: 'bold', color: '#ffffff', marginBottom: 10 },
      subtitle: { fontSize: 14, color: '#a1a1aa', marginBottom: 30, textAlign: 'center' },
      featureBox: { width: '100%', backgroundColor: '#18181b', borderRadius: 8, padding: 15, borderWidth: 1, borderColor: '#27272a' },
      featureTitle: { color: '#818cf8', fontWeight: 'bold', marginBottom: 10 }
    });
  `;

  const packageJson = {
    name: `mobile-${projectId}`,
    version: '1.0.0',
    scripts: {
      "start": "expo start",
      "android": "expo start --android",
      "ios": "expo start --ios",
      "web": "expo start --web"
    },
    dependencies: {
      "expo": "~49.0.15",
      "react": "18.2.0",
      "react-native": "0.72.6",
      "expo-status-bar": "~1.6.0"
    }
  };

  return res.json({
    message: 'Mobile Expo bundle generated successfully',
    projectId,
    files: [
      { path: 'App.tsx', content: appTsx },
      { path: 'package.json', content: JSON.stringify(packageJson, null, 2) }
    ],
    qrUrl: `http://localhost:${PORT}/api/v1/qr-preview?projectId=${projectId}`
  });
}

// Serves the simulated QR Code endpoint
app.get('/api/v1/qr-preview', async (req, res) => {
  const { projectId } = req.query;
  const simulatedExpoUrl = `exp://127.0.0.1:19000/--/projects/${projectId || 'demo'}`;
  
  try {
    const qrDataUrl = await QRCode.toDataURL(simulatedExpoUrl);
    // Convert base64 data to buffer and return as image
    const base64Data = qrDataUrl.replace(/^data:image\/png;base64,/, "");
    const imgBuffer = Buffer.from(base64Data, 'base64');
    
    res.writeHead(200, {
      'Content-Type': 'image/png',
      'Content-Length': imgBuffer.length
    });
    res.end(imgBuffer);
  } catch (err) {
    res.status(500).json({ error: 'Failed to synthesize mobile QR code image' });
  }
});

app.listen(PORT, () => {
  console.log(`[MOBILE BUILDER] Expo agent scaffolding microservice active on port ${PORT}`);
});
