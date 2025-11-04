// Deployment Preparation Script
// Run this before deploying to Render

const fs = require('fs');
const path = require('path');

console.log('🚀 Preparing for Render Deployment...\n');

// Check required files
const requiredFiles = [
  'package.json',
  'prisma/schema.prisma',
  'src/server-prisma.js',
  'render.yaml',
  '.env.example'
];

console.log('✅ Checking required files...');
let allFilesExist = true;

requiredFiles.forEach(file => {
  const exists = fs.existsSync(path.join(__dirname, file));
  if (exists) {
    console.log(`   ✓ ${file}`);
  } else {
    console.log(`   ✗ ${file} - MISSING!`);
    allFilesExist = false;
  }
});

if (!allFilesExist) {
  console.log('\n❌ Some required files are missing. Please create them before deploying.');
  process.exit(1);
}

// Check package.json scripts
console.log('\n✅ Checking package.json scripts...');
const packageJson = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8'));

const requiredScripts = {
  'start': 'node src/server-prisma.js',
  'prisma:generate': 'prisma generate',
  'prisma:push': 'prisma db push'
};

let allScriptsCorrect = true;

Object.entries(requiredScripts).forEach(([script, command]) => {
  if (packageJson.scripts && packageJson.scripts[script]) {
    console.log(`   ✓ ${script}: ${packageJson.scripts[script]}`);
  } else {
    console.log(`   ✗ ${script} - MISSING or INCORRECT!`);
    console.log(`     Expected: ${command}`);
    allScriptsCorrect = false;
  }
});

// Check dependencies
console.log('\n✅ Checking dependencies...');
const requiredDeps = [
  '@prisma/client',
  'express',
  'cors',
  'dotenv',
  'bcryptjs',
  'jsonwebtoken',
  'prisma'
];

let allDepsInstalled = true;

requiredDeps.forEach(dep => {
  const inDeps = packageJson.dependencies && packageJson.dependencies[dep];
  const inDevDeps = packageJson.devDependencies && packageJson.devDependencies[dep];
  
  if (inDeps || inDevDeps) {
    console.log(`   ✓ ${dep}`);
  } else {
    console.log(`   ✗ ${dep} - NOT INSTALLED!`);
    allDepsInstalled = false;
  }
});

// Check .gitignore
console.log('\n✅ Checking .gitignore...');
const gitignorePath = path.join(__dirname, '.gitignore');
if (fs.existsSync(gitignorePath)) {
  const gitignore = fs.readFileSync(gitignorePath, 'utf8');
  const requiredIgnores = ['.env', 'node_modules'];
  
  requiredIgnores.forEach(item => {
    if (gitignore.includes(item)) {
      console.log(`   ✓ ${item} is ignored`);
    } else {
      console.log(`   ⚠ ${item} should be in .gitignore`);
    }
  });
} else {
  console.log('   ⚠ .gitignore file not found');
}

// Summary
console.log('\n' + '='.repeat(50));
if (allFilesExist && allScriptsCorrect && allDepsInstalled) {
  console.log('✅ Your project is ready for deployment!');
  console.log('\n📋 Next steps:');
  console.log('   1. Push your code to GitHub');
  console.log('   2. Create PostgreSQL database on Render');
  console.log('   3. Create Web Service on Render');
  console.log('   4. Set environment variables');
  console.log('   5. Deploy!');
  console.log('\n📖 See DEPLOYMENT_GUIDE.md for detailed instructions');
} else {
  console.log('⚠️  Please fix the issues above before deploying.');
}
console.log('='.repeat(50) + '\n');
