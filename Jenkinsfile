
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
                sh 'adb devices'
            }
        }

        stage('Run Appium Tests') {
            steps {
                withCredentials([
                    string(credentialsId: 'sat2farm-mobile', variable: 'TEST_MOBILE'),
                    string(credentialsId: 'sat2farm-password', variable: 'TEST_PASSWORD')
                ]) {
                    sh 'npm test'
                }
            }
        }
    }

    post {
        always {
            echo 'Sat2Farm automation pipeline completed.'
        }
    }
}
