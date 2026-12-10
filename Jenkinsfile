
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out Sat2Farm Appium Automation'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Node dependencies'
                sh 'npm install'
            }
        }

        stage('Verify Environment') {
            steps {
                sh 'node --version'
                sh 'npm --version'
                echo 'Environment verification completed'
            }
        }
    }
}
