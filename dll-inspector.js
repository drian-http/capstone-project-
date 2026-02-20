/**
 * DLL Inspector Tool
 * Use this to check what functions are available in your libzkfpcsharp.dll
 * 
 * Usage:
 * 1. Save this as dll-inspector.js in your project root
 * 2. Run: node dll-inspector.js
 * 
 * This will attempt to load various function names and report which ones work
 */

import koffi from 'koffi';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to your DLL
const dllPath = path.join(__dirname, 'resources', 'libzkfpcsharp.dll');

console.log('='.repeat(60));
console.log('ZKTeco DLL Inspector');
console.log('='.repeat(60));
console.log(`DLL Path: ${dllPath}`);
console.log('');

try {
  console.log('Loading DLL...');
  const lib = koffi.load(dllPath);
  console.log('✓ DLL loaded successfully');
  console.log('');
  
  // List of possible function names to test
  const functionsToTest = {
    'Init': [
      'ZKFPM_Init',
      'Init',
      'zkfpm_Init',
      'ZKFP_Init',
      'ZKFPInit',
      'ZKFPM_Initialize'
    ],
    'Terminate': [
      'ZKFPM_Terminate',
      'Terminate',
      'zkfpm_Terminate',
      'ZKFP_Terminate'
    ],
    'GetDeviceCount': [
      'ZKFPM_GetDeviceCount',
      'GetDeviceCount',
      'zkfpm_GetDeviceCount',
      'ZKFP_GetDeviceCount'
    ],
    'OpenDevice': [
      'ZKFPM_OpenDevice',
      'OpenDevice',
      'zkfpm_OpenDevice',
      'ZKFP_OpenDevice'
    ],
    'CloseDevice': [
      'ZKFPM_CloseDevice',
      'CloseDevice',
      'zkfpm_CloseDevice',
      'ZKFP_CloseDevice'
    ],
    'AcquireFingerprint': [
      'ZKFPM_AcquireFingerprint',
      'AcquireFingerprint',
      'zkfpm_AcquireFingerprint',
      'ZKFP_AcquireFingerprint',
      'ZKFPM_Acquire'
    ],
    'MatchFinger': [
      'ZKFPM_MatchFinger',
      'MatchFinger',
      'zkfpm_MatchFinger',
      'ZKFP_MatchFinger',
      'ZKFPM_Match'
    ],
    'GetParameters': [
      'ZKFPM_GetParameters',
      'GetParameters',
      'zkfpm_GetParameters',
      'ZKFP_GetParameters'
    ],
    'GetImageQuality': [
      'ZKFPM_GetImageQuality',
      'GetImageQuality',
      'zkfpm_GetImageQuality',
      'ZKFP_GetImageQuality'
    ],
    'Merge': [
      'ZKFPM_Merge',
      'Merge',
      'zkfpm_Merge',
      'ZKFP_Merge'
    ]
  };

  const results = {};

  console.log('Testing function names...');
  console.log('-'.repeat(60));
  
  for (const [category, names] of Object.entries(functionsToTest)) {
    console.log(`\n${category}:`);
    let found = false;
    
    for (const funcName of names) {
      try {
        // Try to load the function with minimal signature
        const func = lib.func('int', funcName, []);
        console.log(`  ✓ ${funcName} - FOUND`);
        if (!results[category]) {
          results[category] = funcName;
        }
        found = true;
      } catch (e) {
        console.log(`  ✗ ${funcName} - not found`);
      }
    }
    
    if (!found) {
      console.log(`  ⚠ No working function found for ${category}`);
    }
  }

  console.log('');
  console.log('='.repeat(60));
  console.log('SUMMARY - Working Functions:');
  console.log('='.repeat(60));
  
  if (Object.keys(results).length === 0) {
    console.log('⚠ WARNING: No functions could be loaded!');
    console.log('');
    console.log('Possible issues:');
    console.log('1. Wrong DLL architecture (32-bit vs 64-bit)');
    console.log('2. Missing dependencies (other DLLs required)');
    console.log('3. Incorrect DLL file');
    console.log('');
    console.log('Check your Node.js architecture:');
    console.log(`  Current: ${process.arch} (should match DLL architecture)`);
  } else {
    console.log('');
    for (const [category, funcName] of Object.entries(results)) {
      console.log(`${category}: ${funcName}`);
    }
    console.log('');
    console.log('✓ Use these function names in your fingerprintService.js');
  }

  console.log('');
  console.log('='.repeat(60));
  console.log('Additional Information:');
  console.log('='.repeat(60));
  console.log(`Node.js version: ${process.version}`);
  console.log(`Process architecture: ${process.arch}`);
  console.log(`Platform: ${process.platform}`);
  
} catch (error) {
  console.error('');
  console.error('✗ ERROR loading DLL:');
  console.error(error.message);
  console.error('');
  console.error('Common solutions:');
  console.error('1. Check DLL path is correct');
  console.error('2. Ensure DLL architecture matches Node.js architecture');
  console.error('   - For 64-bit Node.js, use x64 version of DLL');
  console.error('   - For 32-bit Node.js, use x86 version of DLL');
  console.error('3. Install Visual C++ Redistributable');
  console.error('4. Copy all required DLLs (libzkfp.dll may also be needed)');
}

console.log('');