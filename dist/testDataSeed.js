"use strict";
// import { PrismaClient } from '@prisma/client';
// import crypto from 'crypto';
Object.defineProperty(exports, "__esModule", { value: true });
// const prisma = new PrismaClient();
// // Helper function to generate UUID
// const generateId = () => {
//   return crypto.randomUUID();
// };
// // User ID (existing user)
// const userId = '71998a0d-0d9d-4156-ac68-38d97818c74e';
// export async function seedData() {
//   try {
//     console.log('🌱 Starting seed process...\n');
//     // Calculate dates
//     const today = new Date('2025-12-08');
//     const startDate = new Date('2025-10-08');
//     // ============================================
//     // STEP 1: Update User Profile
//     // ============================================
//     console.log('👤 Updating user profile...');
//     await prisma.user.update({
//       where: { id: userId },
//       data: {
//         currentGoal: 'BUILD_MUSCLE',
//         weight: 85.5,
//         height: 178,
//         gender: 'MALE',
//         dateOfBirth: new Date('1995-03-15T00:00:00.000Z'),
//         isEmailVerified: true,
//         lastLoginAt: today
//       }
//     });
//     console.log('✅ User profile updated\n');
//     // ============================================
//     // STEP 2: Create Weekly Plan
//     // ============================================
//     console.log('📋 Creating weekly workout plan...');
//     const weeklyPlan = await prisma.weeklyPlan.create({
//       data: {
//         id: generateId(),
//         userId: userId,
//         name: "Pro Bodybuilder Push/Pull/Legs Split",
//         description: "Advanced 6-day split focusing on hypertrophy and strength. Each muscle group trained twice per week with optimal volume.",
//         isActive: true,
//         startDate: startDate,
//         createdAt: startDate,
//         updatedAt: today
//       }
//     });
//     console.log(`✅ Weekly plan created: ${weeklyPlan.name}\n`);
//     // ============================================
//     // STEP 3: Create Workout Days
//     // ============================================
//     console.log('📅 Creating workout days...');
//     const workoutDaysData = [
//       {
//         dayOfWeek: 1,
//         name: "Push Day A - Chest & Shoulders Focus",
//         isRestDay: false,
//         notes: "Focus on heavy compound movements first, then isolation work",
//         order: 1
//       },
//       {
//         dayOfWeek: 2,
//         name: "Pull Day A - Back Thickness",
//         isRestDay: false,
//         notes: "Emphasize rowing movements for back thickness",
//         order: 2
//       },
//       {
//         dayOfWeek: 3,
//         name: "Leg Day A - Quad Focus",
//         isRestDay: false,
//         notes: "High volume leg day with quad emphasis",
//         order: 3
//       },
//       {
//         dayOfWeek: 4,
//         name: "Push Day B - Shoulder & Triceps Focus",
//         isRestDay: false,
//         notes: "More shoulder volume, lighter chest work",
//         order: 4
//       },
//       {
//         dayOfWeek: 5,
//         name: "Pull Day B - Back Width & Arms",
//         isRestDay: false,
//         notes: "Vertical pulling movements for back width",
//         order: 5
//       },
//       {
//         dayOfWeek: 6,
//         name: "Leg Day B - Hamstring & Glute Focus",
//         isRestDay: false,
//         notes: "Posterior chain emphasis with hamstrings and glutes",
//         order: 6
//       },
//       {
//         dayOfWeek: 7,
//         name: "Rest & Recovery",
//         isRestDay: true,
//         notes: "Active recovery - light cardio, stretching, or complete rest",
//         order: 7
//       }
//     ];
//     const workoutDays = [];
//     for (const day of workoutDaysData) {
//       const workoutDay = await prisma.workoutDay.create({
//         data: {
//           id: generateId(),
//           weeklyPlanId: weeklyPlan.id,
//           ...day,
//           createdAt: startDate,
//           updatedAt: today
//         }
//       });
//       workoutDays.push(workoutDay);
//       console.log(`  ✓ ${workoutDay.name}`);
//     }
//     console.log(`✅ Created ${workoutDays.length} workout days\n`);
//     // ============================================
//     // STEP 4: Create Planned Exercises
//     // ============================================
//     console.log('💪 Creating planned exercises...');
//     const exercisesConfig = [
//       // Push Day A
//       [
//         { exerciseName: "Flat Barbell Bench Press", muscleGroup: "CHEST", targetSets: 4, targetReps: "6-8", targetWeight: 100, restSeconds: 180, order: 1 },
//         { exerciseName: "Incline Dumbbell Press", muscleGroup: "CHEST", targetSets: 4, targetReps: "8-10", targetWeight: 40, restSeconds: 120, order: 2 },
//         { exerciseName: "Standing Overhead Press", muscleGroup: "SHOULDERS", targetSets: 4, targetReps: "6-8", targetWeight: 60, restSeconds: 150, order: 3 },
//         { exerciseName: "Dumbbell Lateral Raises", muscleGroup: "SHOULDERS", targetSets: 4, targetReps: "12-15", targetWeight: 12, restSeconds: 60, order: 4 },
//         { exerciseName: "Cable Chest Flyes", muscleGroup: "CHEST", targetSets: 3, targetReps: "12-15", targetWeight: 15, restSeconds: 60, order: 5 },
//         { exerciseName: "Tricep Rope Pushdowns", muscleGroup: "TRICEPS", targetSets: 4, targetReps: "12-15", targetWeight: 25, restSeconds: 60, order: 6 },
//         { exerciseName: "Overhead Tricep Extension", muscleGroup: "TRICEPS", targetSets: 3, targetReps: "10-12", targetWeight: 30, restSeconds: 60, order: 7 }
//       ],
//       // Pull Day A
//       [
//         { exerciseName: "Conventional Deadlift", muscleGroup: "BACK", targetSets: 4, targetReps: "5-6", targetWeight: 140, restSeconds: 240, order: 1 },
//         { exerciseName: "Barbell Bent Over Row", muscleGroup: "BACK", targetSets: 4, targetReps: "8-10", targetWeight: 80, restSeconds: 120, order: 2 },
//         { exerciseName: "Chest Supported Row", muscleGroup: "BACK", targetSets: 4, targetReps: "10-12", targetWeight: 35, restSeconds: 90, order: 3 },
//         { exerciseName: "Single Arm Dumbbell Row", muscleGroup: "BACK", targetSets: 3, targetReps: "10-12", targetWeight: 45, restSeconds: 60, order: 4 },
//         { exerciseName: "Face Pulls", muscleGroup: "SHOULDERS", targetSets: 4, targetReps: "15-20", targetWeight: 20, restSeconds: 45, order: 5 },
//         { exerciseName: "Barbell Curl", muscleGroup: "BICEPS", targetSets: 4, targetReps: "8-10", targetWeight: 35, restSeconds: 90, order: 6 },
//         { exerciseName: "Hammer Curls", muscleGroup: "BICEPS", targetSets: 3, targetReps: "10-12", targetWeight: 20, restSeconds: 60, order: 7 }
//       ],
//       // Leg Day A
//       [
//         { exerciseName: "Back Squat", muscleGroup: "LEGS", targetSets: 5, targetReps: "6-8", targetWeight: 120, restSeconds: 240, order: 1 },
//         { exerciseName: "Front Squat", muscleGroup: "LEGS", targetSets: 4, targetReps: "8-10", targetWeight: 80, restSeconds: 180, order: 2 },
//         { exerciseName: "Leg Press", muscleGroup: "LEGS", targetSets: 4, targetReps: "12-15", targetWeight: 200, restSeconds: 120, order: 3 },
//         { exerciseName: "Bulgarian Split Squat", muscleGroup: "LEGS", targetSets: 3, targetReps: "10-12", targetWeight: 25, restSeconds: 90, order: 4 },
//         { exerciseName: "Leg Extension", muscleGroup: "LEGS", targetSets: 4, targetReps: "12-15", targetWeight: 60, restSeconds: 60, order: 5 },
//         { exerciseName: "Walking Lunges", muscleGroup: "LEGS", targetSets: 3, targetReps: "12-15", targetWeight: 20, restSeconds: 60, order: 6 },
//         { exerciseName: "Standing Calf Raises", muscleGroup: "LEGS", targetSets: 5, targetReps: "15-20", targetWeight: 100, restSeconds: 60, order: 7 }
//       ],
//       // Push Day B
//       [
//         { exerciseName: "Incline Barbell Bench Press", muscleGroup: "CHEST", targetSets: 4, targetReps: "8-10", targetWeight: 80, restSeconds: 120, order: 1 },
//         { exerciseName: "Dumbbell Shoulder Press", muscleGroup: "SHOULDERS", targetSets: 4, targetReps: "8-10", targetWeight: 35, restSeconds: 120, order: 2 },
//         { exerciseName: "Arnold Press", muscleGroup: "SHOULDERS", targetSets: 3, targetReps: "10-12", targetWeight: 25, restSeconds: 90, order: 3 },
//         { exerciseName: "Cable Lateral Raises", muscleGroup: "SHOULDERS", targetSets: 4, targetReps: "12-15", targetWeight: 8, restSeconds: 45, order: 4 },
//         { exerciseName: "Reverse Pec Deck", muscleGroup: "SHOULDERS", targetSets: 4, targetReps: "12-15", targetWeight: 40, restSeconds: 60, order: 5 },
//         { exerciseName: "Close Grip Bench Press", muscleGroup: "TRICEPS", targetSets: 4, targetReps: "8-10", targetWeight: 70, restSeconds: 120, order: 6 },
//         { exerciseName: "Dips", muscleGroup: "TRICEPS", targetSets: 3, targetReps: "10-12", targetWeight: 20, restSeconds: 90, order: 7 }
//       ],
//       // Pull Day B
//       [
//         { exerciseName: "Pull-ups", muscleGroup: "BACK", targetSets: 4, targetReps: "8-10", targetWeight: 10, restSeconds: 120, order: 1 },
//         { exerciseName: "Lat Pulldown", muscleGroup: "BACK", targetSets: 4, targetReps: "10-12", targetWeight: 70, restSeconds: 90, order: 2 },
//         { exerciseName: "Meadows Row", muscleGroup: "BACK", targetSets: 4, targetReps: "10-12", targetWeight: 35, restSeconds: 90, order: 3 },
//         { exerciseName: "Straight Arm Pulldown", muscleGroup: "BACK", targetSets: 3, targetReps: "12-15", targetWeight: 25, restSeconds: 60, order: 4 },
//         { exerciseName: "Shrugs", muscleGroup: "BACK", targetSets: 4, targetReps: "12-15", targetWeight: 50, restSeconds: 60, order: 5 },
//         { exerciseName: "Incline Dumbbell Curl", muscleGroup: "BICEPS", targetSets: 4, targetReps: "10-12", targetWeight: 18, restSeconds: 60, order: 6 },
//         { exerciseName: "Cable Curl", muscleGroup: "BICEPS", targetSets: 3, targetReps: "12-15", targetWeight: 20, restSeconds: 45, order: 7 }
//       ],
//       // Leg Day B
//       [
//         { exerciseName: "Romanian Deadlift", muscleGroup: "GLUTES", targetSets: 4, targetReps: "8-10", targetWeight: 100, restSeconds: 150, order: 1 },
//         { exerciseName: "Hip Thrust", muscleGroup: "GLUTES", targetSets: 4, targetReps: "10-12", targetWeight: 120, restSeconds: 120, order: 2 },
//         { exerciseName: "Lying Leg Curl", muscleGroup: "LEGS", targetSets: 4, targetReps: "10-12", targetWeight: 50, restSeconds: 90, order: 3 },
//         { exerciseName: "Walking Lunges", muscleGroup: "GLUTES", targetSets: 3, targetReps: "12-15", targetWeight: 25, restSeconds: 90, order: 4 },
//         { exerciseName: "Leg Press (High Foot)", muscleGroup: "GLUTES", targetSets: 3, targetReps: "12-15", targetWeight: 180, restSeconds: 90, order: 5 },
//         { exerciseName: "Cable Pull Through", muscleGroup: "GLUTES", targetSets: 3, targetReps: "15-20", targetWeight: 30, restSeconds: 60, order: 6 },
//         { exerciseName: "Seated Calf Raises", muscleGroup: "LEGS", targetSets: 4, targetReps: "15-20", targetWeight: 40, restSeconds: 45, order: 7 }
//       ]
//     ];
//     let totalExercises = 0;
//     for (let i = 0; i < workoutDays.length - 1; i++) { // Skip rest day
//       const currentExercises = exercisesConfig[i];
//       const currentDay = workoutDays[i];
//       if (!currentExercises || !currentDay) continue;
//       for (const exercise of currentExercises) {
//         await prisma.plannedExercise.create({
//           data: {
//             id: generateId(),
//             workoutDayId: currentDay.id,
//             ...exercise,
//             notes: `Progressive overload focus - increase weight when you hit top of rep range`,
//             createdAt: startDate,
//             updatedAt: today
//           }
//         });
//         totalExercises++;
//       }
//       console.log(`  ✓ Added ${currentExercises.length} exercises to ${currentDay.name}`);
//     }
//     console.log(`✅ Created ${totalExercises} planned exercises\n`);
//     // ============================================
//     // STEP 5: Generate Workout Sessions & Sets
//     // ============================================
//     console.log('🏋️ Generating 2 months of workout history...');
//     const moods = ['EXCELLENT', 'GOOD', 'GOOD', 'AVERAGE', 'GOOD', 'EXCELLENT', 'TIRED'];
//     const energyLevels = [9, 8, 8, 7, 8, 9, 6];
//     let totalXP = 0;
//     let totalWorkouts = 0;
//     let totalSetsCount = 0;
//     let currentDate = new Date(startDate);
//     while (currentDate <= today) {
//       const dayOfWeek = currentDate.getDay() === 0 ? 7 : currentDate.getDay();
//       const workoutDay = workoutDays.find(wd => wd.dayOfWeek === dayOfWeek);
//       if (workoutDay && !workoutDay.isRestDay) {
//         const startTime = new Date(currentDate);
//         startTime.setHours(17, 30, 0);
//         const endTime = new Date(startTime);
//         endTime.setMinutes(startTime.getMinutes() + (75 + Math.floor(Math.random() * 20)));
//         const durationMin = Math.floor((endTime - startTime) / 60000);
//         const xpEarned = 100 + Math.floor(Math.random() * 50);
//         totalXP += xpEarned;
//         totalWorkouts++;
//         // Create workout session
//         const session = await prisma.workoutSession.create({
//           data: {
//             id: generateId(),
//             userId: userId,
//             workoutDayId: workoutDay.id,
//             sessionDate: new Date(currentDate),
//             dayName: workoutDay.name,
//             status: 'COMPLETED',
//             startedAt: startTime,
//             completedAt: endTime,
//             durationMin: durationMin,
//             mood: moods[Math.floor(Math.random() * moods.length)],
//             energyLevel: energyLevels[Math.floor(Math.random() * energyLevels.length)],
//             notes: `Great session! Felt strong and focused.`,
//             xpEarned: xpEarned,
//             createdAt: currentDate,
//             updatedAt: currentDate
//           }
//         });
//         // Get planned exercises for this day
//         const plannedExercises = await prisma.plannedExercise.findMany({
//           where: { workoutDayId: workoutDay.id },
//           orderBy: { order: 'asc' }
//         });
//         let sessionTotalSets = 0;
//         let sessionTotalVolume = 0;
//         // Create sets for each exercise
//         for (const exercise of plannedExercises) {
//           const weeksPassed = Math.floor((currentDate.getTime() - startDate.getTime()) / (7 * 24 * 60 * 60 * 1000));
//           const weightIncrease = 1 + (weeksPassed * 0.02);
//           const actualWeight = exercise.targetWeight ? exercise.targetWeight * weightIncrease : null;
//           const repsRange = exercise.targetReps.split('-');
//           const minReps = parseInt(repsRange[0]);
//           const maxReps = parseInt(repsRange[1] || repsRange[0]);
//           for (let setNum = 1; setNum <= exercise.targetSets; setNum++) {
//             const actualReps = minReps + Math.floor(Math.random() * (maxReps - minReps + 1));
//             const volume = actualWeight ? actualReps * actualWeight : 0;
//             sessionTotalVolume += volume;
//             sessionTotalSets++;
//             totalSetsCount++;
//             await prisma.exerciseSet.create({
//               data: {
//                 id: generateId(),
//                 sessionId: session.id,
//                 exerciseName: exercise.exerciseName,
//                 muscleGroup: exercise.muscleGroup,
//                 setNumber: setNum,
//                 reps: actualReps,
//                 weight: actualWeight ? parseFloat(actualWeight.toFixed(1)) : null,
//                 restSeconds: exercise.restSeconds,
//                 formRating: 4 + Math.floor(Math.random() * 2),
//                 difficulty: 3 + Math.floor(Math.random() * 2),
//                 isPersonalRecord: Math.random() > 0.95,
//                 createdAt: new Date(startTime.getTime() + (setNum * 3 * 60 * 1000))
//               }
//             });
//           }
//         }
//         // Update session totals
//         await prisma.workoutSession.update({
//           where: { id: session.id },
//           data: {
//             totalSets: sessionTotalSets,
//             totalVolume: Math.round(sessionTotalVolume)
//           }
//         });
//         console.log(`  ✓ ${currentDate.toISOString().split('T')[0]} - ${workoutDay.name} (${sessionTotalSets} sets, ${Math.round(sessionTotalVolume)}kg volume)`);
//       }
//       currentDate.setDate(currentDate.getDate() + 1);
//     }
//     console.log(`✅ Created ${totalWorkouts} workout sessions with ${totalSetsCount} exercise sets\n`);
//     // ============================================
//     // STEP 6: Create Achievements
//     // ============================================
//     console.log('🏆 Creating achievements...');
//     const achievements = [
//       {
//         title: "First Workout Complete!",
//         description: "You completed your first workout. This is just the beginning!",
//         iconUrl: "🎯",
//         xpReward: 50,
//         unlockedAt: new Date('2025-10-08T18:00:00')
//       },
//       {
//         title: "Week Warrior",
//         description: "Completed 7 consecutive workouts",
//         iconUrl: "💪",
//         xpReward: 100,
//         unlockedAt: new Date('2025-10-15T18:00:00')
//       },
//       {
//         title: "Iron Will",
//         description: "Maintained a 30-day workout streak",
//         iconUrl: "🔥",
//         xpReward: 200,
//         unlockedAt: new Date('2025-11-08T18:00:00')
//       },
//       {
//         title: "Volume King",
//         description: "Achieved 50,000kg total volume in a single session",
//         iconUrl: "👑",
//         xpReward: 150,
//         unlockedAt: new Date('2025-11-20T18:00:00')
//       },
//       {
//         title: "Consistency Champion",
//         description: "Completed 50 workouts total",
//         iconUrl: "🏆",
//         xpReward: 300,
//         unlockedAt: new Date('2025-12-01T18:00:00')
//       }
//     ];
//     for (const achievement of achievements) {
//       await prisma.achievement.create({
//         data: {
//           id: generateId(),
//           userId: userId,
//           ...achievement,
//           isRead: achievement.unlockedAt < new Date('2025-12-01') ? true : false,
//           createdAt: achievement.unlockedAt,
//           updatedAt: achievement.unlockedAt
//         }
//       });
//       console.log(`  ✓ ${achievement.title}`);
//     }
//     console.log(`✅ Created ${achievements.length} achievements\n`);
//     // ============================================
//     // STEP 7: Create Chat Messages
//     // ============================================
//     console.log('💬 Creating chat history...');
//     const chatMessages = [
//       {
//         role: "user",
//         content: "Hey! I need help creating a solid bodybuilding program",
//         messageType: "chat",
//         createdAt: new Date('2025-10-07T14:30:00')
//       },
//       {
//         role: "assistant",
//         content: "I'd be happy to help you create a professional bodybuilding program! I've designed a 6-day Push/Pull/Legs split that hits each muscle group twice per week. This is optimal for hypertrophy and matches what pro bodybuilders use. Each workout is structured with compound movements first, followed by isolation work. Ready to dominate the gym?",
//         messageType: "chat",
//         createdAt: new Date('2025-10-07T14:31:00')
//       },
//       {
//         role: "user",
//         content: "About to start my chest workout, any tips?",
//         messageType: "pre_workout",
//         createdAt: new Date('2025-10-08T17:15:00')
//       },
//       {
//         role: "assistant",
//         content: "Let's crush this Push Day! Start with your heavy flat bench press - focus on controlled negatives and explosive concentric. Keep your shoulders retracted and core tight. For your incline work, really squeeze at the top. Don't rush between sets - those 2-3 minutes of rest are crucial for strength. You got this! 💪",
//         messageType: "pre_workout",
//         createdAt: new Date('2025-10-08T17:16:00')
//       },
//       {
//         role: "user",
//         content: "Just finished leg day, feeling destroyed 😅",
//         messageType: "post_workout",
//         createdAt: new Date('2025-10-10T19:30:00')
//       },
//       {
//         role: "assistant",
//         content: "That's what I like to hear! Leg day should humble you every time. You hit 120kg on squats for solid reps - that's serious progress! Make sure to get quality protein within the next hour and prioritize sleep tonight. Those legs are going to grow! Great work hitting all 7 exercises with intensity. 🦵💪",
//         messageType: "post_workout",
//         createdAt: new Date('2025-10-10T19:32:00')
//       },
//       {
//         role: "user",
//         content: "I've been training for a month now. How's my progress looking?",
//         messageType: "plan_review",
//         createdAt: new Date('2025-11-08T20:00:00')
//       },
//       {
//         role: "assistant",
//         content: "Your progress is phenomenal! In one month you've completed 24 workouts with 100% adherence. Your bench press is up from 100kg to 106kg, squat from 120kg to 128kg, and total volume increased by 15%. You've maintained excellent form ratings averaging 4.5/5. You've unlocked the 'Iron Will' achievement for your 30-day streak. This is elite-level consistency! 🔥",
//         messageType: "plan_review",
//         createdAt: new Date('2025-11-08T20:02:00')
//       },
//       {
//         role: "user",
//         content: "Feeling a bit tired today, should I still go heavy?",
//         messageType: "chat",
//         createdAt: new Date('2025-11-25T16:45:00')
//       },
//       {
//         role: "assistant",
//         content: "Listen to your body! If you're feeling run down, this is a perfect day for a deload. Drop the weight by 20-30% but maintain the volume. Focus on perfect form and mind-muscle connection. You can still get an amazing workout without pushing to failure. Recovery is when you actually grow. Smart training beats hard training every time.",
//         messageType: "chat",
//         createdAt: new Date('2025-11-25T16:47:00')
//       }
//     ];
//     for (const message of chatMessages) {
//       await prisma.chatMessage.create({
//         data: {
//           id: generateId(),
//           userId: userId,
//           ...message
//         }
//       });
//     }
//     console.log(`✅ Created ${chatMessages.length} chat messages\n`);
//     // ============================================
//     // STEP 8: Update User Stats
//     // ============================================
//     console.log('📊 Updating user stats...');
//     const level = Math.floor(totalXP / 500) + 1;
//     const currentStreak = Math.floor((today.getTime() - startDate.getTime()) / (7 * 24 * 60 * 60 * 1000)) * 6;
//     await prisma.user.update({
//       where: { id: userId },
//       data: {
//         level: level,
//         xp: totalXP,
//         totalWorkouts: totalWorkouts,
//         currentStreak: currentStreak,
//         longestStreak: currentStreak,
//         updatedAt: today
//       }
//     });
//     console.log(`  ✓ Level: ${level}`);
//     console.log(`  ✓ Total XP: ${totalXP}`);
//     console.log(`  ✓ Total Workouts: ${totalWorkouts}`);
//     console.log(`  ✓ Current Streak: ${currentStreak} days`);
//     console.log('✅ User stats updated\n');
//     // ============================================
//     // SUMMARY
//     // ============================================
//     console.log('════════════════════════════════════════');
//     console.log('🎉 SEED COMPLETED SUCCESSFULLY!');
//     console.log('════════════════════════════════════════');
//     console.log(`📋 Weekly Plans: 1`);
//     console.log(`📅 Workout Days: ${workoutDays.length}`);
//     console.log(`💪 Planned Exercises: ${totalExercises}`);
//     console.log(`🏋️ Workout Sessions: ${totalWorkouts}`);
//     console.log(`📈 Exercise Sets: ${totalSetsCount}`);
//     console.log(`🏆 Achievements: ${achievements.length}`);
//     console.log(`💬 Chat Messages: ${chatMessages.length}`);
//     console.log(`════════════════════════════════════════`);
//     console.log(`👤 User Level: ${level}`);
//     console.log(`⚡ Total XP: ${totalXP}`);
//     console.log(`🔥 Current Streak: ${currentStreak} days`);
//     console.log(`════════════════════════════════════════\n`);
//   } catch (error) {
//     console.error('❌ Error during seeding:', error);
//     throw error;
//   } finally {
//     await prisma.$disconnect();
//   }
// }
// // Allow direct execution
// if (require.main === module) {
//   seedData()
//     .then(() => {
//       console.log('✅ Seed script completed successfully');
//       process.exit(0);
//     })
//     .catch((error) => {
//       console.error('❌ Seed script failed:', error);
//       process.exit(1);
//     });
// }
//# sourceMappingURL=testDataSeed.js.map