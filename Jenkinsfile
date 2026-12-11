
pipeline {
    agent any

    environment {
        PATH = "/home/user/.nvm/versions/node/v22.23.5/bin:/usr/lib/android-sdk/platform-tools:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

      stage('Verify Environment') {
    steps {
        sh 'node --version'
        sh 'npm --version'
        sh 'java -version'
        sh 'adb version'
        sh 'adb devices'
        sh 'curl -f http://127.0.0.1:4723/status'
        sh 'adb -s emulator-5554 shell getprop sys.boot_completed'
    }
}

        stage('Run Appium Tests') {
            steps {
                withCredentials([
                    string(credentialsId: 'sat2farmGreen-mobile', variable: 'TEST_MOBILE'),
                    string(credentialsId: 'sat2farmGreen-password', variable: 'TEST_PASSWORD')
                ]) {
                    sh 'npm test'
                }
            }
        }
    }

    post {
    always {
        allure includeProperties: false,
               jdk: '',
               results: [[path: 'reports/allure-results']]

        echo 'Sat2Farm automation pipeline completed.'
    }
}
}
