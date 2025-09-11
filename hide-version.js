const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const nextjsVersion = require('next/package.json').version;
const escapedVersion = nextjsVersion.replace(/\./g, '\\.');

function hideVersionRecursively(dir) {
  const files = fs.readdirSync(dir, { withFileTypes: true });
  
  for (const file of files) {
    const fullPath = path.join(dir, file.name);
    
    if (file.isDirectory()) {
      hideVersionRecursively(fullPath);
    } else if (file.name.endsWith('.js') || file.name.endsWith('.json')) {
      try {
        let content = fs.readFileSync(fullPath, 'utf8');
        
        // Replace all possible version patterns
        content = content.replace(new RegExp(`version":"${escapedVersion}"`, 'g'), 'version:""');
        content = content.replace(new RegExp(`version:"${escapedVersion}"`, 'g'), 'version:""');
        content = content.replace(new RegExp(`"${nextjsVersion}"`, 'g'), '""');
        content = content.replace(new RegExp(nextjsVersion, 'g'), '');
        
        // Additional Next.js specific patterns
        content = content.replace(/next\.js/gi, '');
        content = content.replace(/Next\.js/g, '');
        content = content.replace(/__NEXT_DATA__/g, '__APP_DATA__');
        content = content.replace(/_next/g, '_app');
        
        fs.writeFileSync(fullPath, content);
      } catch (err) {
        // Skip files that can't be processed
      }
    }
  }
}

try {
  if (fs.existsSync('.next')) {
    hideVersionRecursively('.next');
    
    // Additional cleanup for build manifest
    if (fs.existsSync('.next/BUILD_ID')) {
      fs.writeFileSync('.next/BUILD_ID', 'custom-build');
    }
    
    console.log('Next.js version hidden from all files');
  }
} catch (error) {
  console.error('Error:', error.message);
}
