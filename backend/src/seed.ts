import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.model';
import Class from './models/Class.model';
import Trainer from './models/Trainer.model';
import bcrypt from 'bcryptjs';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fithub');
    console.log('✅ MongoDB connected');

    // Clear existing data
    await User.deleteMany({});
    await Class.deleteMany({});
    await Trainer.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create trainers
    const hashedPassword = await bcrypt.hash('password123', 10);

    const trainer1User = await User.create({
      email: 'toms.silins@levelup.lv',
      password: hashedPassword,
      firstName: 'Toms',
      lastName: 'Siliņš',
      role: 'trainer'
    });

    const trainer2User = await User.create({
      email: 'nikita.orlov@levelup.lv',
      password: hashedPassword,
      firstName: 'Nikita',
      lastName: 'Orlov',
      role: 'trainer'
    });

    const trainer3User = await User.create({
      email: 'darya.larkina@levelup.lv',
      password: hashedPassword,
      firstName: 'Darya',
      lastName: 'Larkina',
      role: 'trainer'
    });

    const trainer4User = await User.create({
      email: 'elizaveta.novikova@levelup.lv',
      password: hashedPassword,
      firstName: 'Elizaveta',
      lastName: 'Novikova',
      role: 'trainer'
    });

    const trainer5User = await User.create({
      email: 'jason.miller@levelup.lv',
      password: hashedPassword,
      firstName: 'Jason',
      lastName: 'Miller',
      role: 'trainer'
    });

    const trainer6User = await User.create({
      email: 'alyssa.shaw@levelup.lv',
      password: hashedPassword,
      firstName: 'Alyssa',
      lastName: 'Shaw',
      role: 'trainer'
    });

    const trainer1 = await Trainer.create({
      userId: trainer1User._id,
      specialization: ['Yoga', 'Pilates', 'Flexibility'],
      bio: 'Certified yoga instructor with 10+ years of experience in mindfulness and flexibility training.',
      experience: 10,
      certifications: ['200-Hour Yoga Teacher Training', 'Pilates Instructor Certification'],
      rating: 4.8,
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
    });

    const trainer2 = await Trainer.create({
      userId: trainer2User._id,
      specialization: ['HIIT', 'CrossFit', 'Strength Training'],
      bio: 'High-intensity training specialist focused on building strength and endurance.',
      experience: 7,
      certifications: ['CrossFit Level 2', 'NASM Certified Personal Trainer'],
      rating: 4.9,
      avatar: 'https://randomuser.me/api/portraits/men/45.jpg'
    });

    const trainer3 = await Trainer.create({
      userId: trainer3User._id,
      specialization: ['Spinning', 'Cardio', 'Endurance'],
      bio: 'Cardio expert specializing in spinning classes and endurance training.',
      experience: 5,
      certifications: ['Indoor Cycling Instructor', 'ACE Group Fitness Instructor'],
      rating: 4.7,
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg'
    });

    const trainer4 = await Trainer.create({
      userId: trainer4User._id,
      specialization: ['Dance', 'Zumba', 'Aerobics'],
      bio: 'Dance fitness instructor bringing energy and fun to every workout session.',
      experience: 6,
      certifications: ['Zumba Instructor', 'Dance Fitness Specialist'],
      rating: 4.9,
      avatar: 'https://randomuser.me/api/portraits/women/68.jpg'
    });

    const trainer5 = await Trainer.create({
      userId: trainer5User._id,
      specialization: ['Boxing', 'MMA', 'Kickboxing'],
      bio: 'Combat sports expert with professional fighting background and coaching experience.',
      experience: 12,
      certifications: ['Boxing Coach Level 2', 'MMA Instructor'],
      rating: 5.0,
      avatar: 'https://randomuser.me/api/portraits/men/52.jpg'
    });

    const trainer6 = await Trainer.create({
      userId: trainer6User._id,
      specialization: ['Swimming', 'Aqua Fitness', 'Triathlon Training'],
      bio: 'Professional swimmer and aqua fitness specialist with Olympic training experience.',
      experience: 9,
      certifications: ['Swim Coach Level 3', 'Aqua Fitness Instructor', 'Triathlon Coach'],
      rating: 4.8,
      avatar: 'https://randomuser.me/api/portraits/women/32.jpg'
    });

    console.log('👥 Created trainers');

    // Create classes
    const now = new Date();
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    const dayAfter = new Date(now.getTime() + 48 * 60 * 60 * 1000);

    await Class.create([
      {
        name: 'Morning Yoga Flow',
        description: 'Start your day with energizing yoga poses and breathing exercises. Perfect for all levels.',
        trainerId: trainer1._id,
        schedule: new Date(tomorrow.setHours(8, 0, 0, 0)),
        duration: 60,
        capacity: 20,
        enrolledUsers: [],
        category: 'Yoga',
        difficulty: 'beginner'
      },
      {
        name: 'Power HIIT',
        description: 'High-intensity interval training to burn calories and build strength. Bring your A-game!',
        trainerId: trainer2._id,
        schedule: new Date(tomorrow.setHours(18, 0, 0, 0)),
        duration: 45,
        capacity: 15,
        enrolledUsers: [],
        category: 'HIIT',
        difficulty: 'advanced'
      },
      {
        name: 'Spin & Burn',
        description: 'Indoor cycling class with heart-pumping music and challenging intervals.',
        trainerId: trainer3._id,
        schedule: new Date(tomorrow.setHours(19, 0, 0, 0)),
        duration: 50,
        capacity: 25,
        enrolledUsers: [],
        category: 'Cardio',
        difficulty: 'intermediate'
      },
      {
        name: 'Pilates Core Strength',
        description: 'Focus on core stability and flexibility through controlled movements.',
        trainerId: trainer1._id,
        schedule: new Date(dayAfter.setHours(10, 0, 0, 0)),
        duration: 55,
        capacity: 18,
        enrolledUsers: [],
        category: 'Pilates',
        difficulty: 'beginner'
      },
      {
        name: 'CrossFit WOD',
        description: 'Workout of the Day featuring functional movements at high intensity.',
        trainerId: trainer2._id,
        schedule: new Date(dayAfter.setHours(17, 30, 0, 0)),
        duration: 60,
        capacity: 12,
        enrolledUsers: [],
        category: 'CrossFit',
        difficulty: 'advanced'
      },
      {
        name: 'Sunset Yoga',
        description: 'Relaxing evening yoga session to unwind and stretch after a long day.',
        trainerId: trainer1._id,
        schedule: new Date(dayAfter.setHours(19, 30, 0, 0)),
        duration: 60,
        capacity: 20,
        enrolledUsers: [],
        category: 'Yoga',
        difficulty: 'beginner'
      },
      {
        name: 'Cardio Blast',
        description: 'Non-stop cardio workout combining spinning, jumping, and dance moves.',
        trainerId: trainer3._id,
        schedule: new Date(tomorrow.setHours(12, 0, 0, 0)),
        duration: 45,
        capacity: 20,
        enrolledUsers: [],
        category: 'Cardio',
        difficulty: 'intermediate'
      },
      {
        name: 'Strength & Conditioning',
        description: 'Build muscle and improve overall fitness with weight training and conditioning exercises.',
        trainerId: trainer2._id,
        schedule: new Date(tomorrow.setHours(16, 0, 0, 0)),
        duration: 60,
        capacity: 15,
        enrolledUsers: [],
        category: 'Strength',
        difficulty: 'intermediate'
      },
      {
        name: 'Boxing Fundamentals',
        description: 'Learn proper boxing techniques, footwork, and combinations from a professional coach.',
        trainerId: trainer5._id,
        schedule: new Date(tomorrow.setHours(17, 0, 0, 0)),
        duration: 60,
        capacity: 12,
        enrolledUsers: [],
        category: 'Boxing',
        difficulty: 'beginner'
      },
      {
        name: 'MMA Combat Training',
        description: 'Mixed martial arts training combining striking, grappling, and ground techniques.',
        trainerId: trainer5._id,
        schedule: new Date(dayAfter.setHours(18, 0, 0, 0)),
        duration: 90,
        capacity: 10,
        enrolledUsers: [],
        category: 'MMA',
        difficulty: 'advanced'
      },
      {
        name: 'Kickboxing Power',
        description: 'High-energy kickboxing session combining punches and kicks for a full-body workout.',
        trainerId: trainer5._id,
        schedule: new Date(tomorrow.setHours(20, 0, 0, 0)),
        duration: 60,
        capacity: 15,
        enrolledUsers: [],
        category: 'Kickboxing',
        difficulty: 'intermediate'
      },
      {
        name: 'Aqua Fitness',
        description: 'Low-impact water-based workout perfect for all fitness levels and joint-friendly exercise.',
        trainerId: trainer6._id,
        schedule: new Date(tomorrow.setHours(9, 0, 0, 0)),
        duration: 45,
        capacity: 20,
        enrolledUsers: [],
        category: 'Aqua Fitness',
        difficulty: 'beginner'
      },
      {
        name: 'Swimming Technique',
        description: 'Improve your swimming strokes and breathing techniques with professional coaching.',
        trainerId: trainer6._id,
        schedule: new Date(dayAfter.setHours(7, 0, 0, 0)),
        duration: 60,
        capacity: 10,
        enrolledUsers: [],
        category: 'Swimming',
        difficulty: 'intermediate'
      }
    ]);

    console.log('👥 Created trainers');
    console.log('✅ Database seeded successfully!');
    console.log('\nTest credentials:');
    console.log('Trainer 1: toms.silins@levelup.lv / password123');
    console.log('Trainer 2: nikita.orlov@levelup.lv / password123');
    console.log('Trainer 3: darya.larkina@levelup.lv / password123');
    console.log('Trainer 4: elizaveta.novikova@levelup.lv / password123');
    console.log('Trainer 5: jason.miller@levelup.lv / password123');
    console.log('Trainer 6: alyssa.shaw@levelup.lv / password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
