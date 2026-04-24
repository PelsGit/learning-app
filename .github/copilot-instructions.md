# Copilot instructions

This project is a Microsoft exam learning platform designed to help students prepare for Microsoft certification exams in an interactive and agentic-driven way.
The project will be agentic driven, which means the student will be able to interact with the system and the system will help prepare content for the student to learn. The system will be able to generate content, quizzes, and other learning materials based on the student's needs and preferences.
The way of learning will be the same experience like on other websites like boot.dev and datacamp and introduce gamification elements in later iterations of the project. The student will progress through modules, complete hands-on exercises, and take quizzes in an interactive and guided manner, similar to the learning flow on those platforms.


## Example of exam preparation
1. The student selects the "Microsoft Certified: Azure Fundamentals" exam.
2. The systems loads the pre-created learning content for the Azure Fundamentals exam from the database, which was generated ahead of time using official Microsoft study guides and Microsoft Learn materials.
4. First theory modules will be presented. This theory content will be from the official corresponding Microsoft Learn modules.
5. After the student completes the theory modules, the system will prepare a lab for the student to practice the skills they just learned. The lab will be a hands-on exercise that allows the student to apply the knowledge they just acquired in a practical way. The system will provide step-by-step instructions and guidance to help the student complete the lab successfully. A grading agent will determine if the student completed the lab successfully and provide feedback on their performance. If the student struggled with certain parts of the lab, the system will recommend additional resources or practice exercises to help them improve in those areas.
6. After the student completes the lab, the system will generate a quiz to test the student's understanding of the material. The quiz will simulate the format of the actual exam, with multiple-choice, case study, drag drop, the whole shebang questions and a time limit. The system will provide feedback on the student's performance and identify areas where they may need to focus more attention in their studies. 
7. These exams at the end of each topic will be interactive, meaning, the student will be able to interact with a learning agent during the exam, which will be able to provide hints and guidance to the student if they get stuck on a question. This will help the student to learn from their mistakes and improve their understanding of the material.
8. Once the student completes all the topics and passes all the quizzes, the system will provide a final exam that simulates the actual Microsoft certification exam. The student will be able to take this final exam to assess their readiness for the real exam and identify any areas where they may need to focus more attention before taking the actual exam. The student will not be able to interact with the Learning Agent during the final exam, as it will be a simulation of the real exam environment. However, after the student completes the final exam, the system will provide detailed feedback on their performance and identify any areas where they may need to focus more attention before taking the actual exam.


## content generation
We will create content per exam. The content will be the same for all students, but the system will be able to personalize the learning experience for each student based on their preferences and needs. For example, if a student wants to focus more on certain topics, the system can recommend additional resources and practice exercises in those areas. If a student is struggling with certain topics, the system can provide additional explanations and examples to help them understand the material better.
This means that the content generation will be done before the student can pick that specific exam. This is a seperate process. The content will be stored inside a database. 

All materials will be used from official Microsoft documentation, before the system will present the materials to the student, it will grab the official study guide, like this one: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103 and the materials for the documentation will be from microsoft learn, like this one: https://learn.microsoft.com/en-us/training/courses/ai-103t00


## technology stack
Any technology used needs to be containerized and able to run in a Linux environment. During the developmnent phase it will run in docker containers, locally on a laptop, in the future it will run on Azure Container Apps.
The technology language stack will be determined later, during the creation of the project.
To enable the AI agents, we will use Azure AI Foundry services.
The front-end design will be the same look and feel as the boot.dev platform.

## Gamification
We will also use incentives such as levels, badges, gamification elements, and progress tracking to motivate students and make the learning experience more engaging and interactive.
This will not be required in the first MVP versions, but will be considered for future iterations once the core learning and exam preparation functionality is in place.

## labs
The labs will be created using a combination of Microsoft Bicep and bash scripts. The student will be given only permissions it needs to complete the lab, and the system will automatically clean up the resources after the lab is completed. 
The labs will adhere to Microsoft Cloud Adoption Framework and Microsoft Well-Architected Framework best practices. 
The labs will be deployed using Github Actions.

## Development process
The project will be developed in a staged approach. The copilot can determine what stages that looks like, priorize things to do first and keep the stage progression in memory in this markdown file.
We will start with pure development, which means the entire project will run in docker containers on a local laptop. Once we get the core functionality working locally and the development cycle is stable, we will move towards deploying the containers to Azure Container Apps for a more production-like environment to test scalability, reliability, and integration with Azure services.

## legal
The materials used for exam questions must be randomly generated based on official Microsoft documentation and study guides to ensure that the content is accurate, up-to-date, and legally compliant. Since there are many braindump websites, we explicitly exclude any content from those sources to avoid copyright infringement and strictly adhere to the Microsoft NDA and legal requirements: https://learn.microsoft.com/en-us/credentials/support/certification-exam-candidate-agreement
