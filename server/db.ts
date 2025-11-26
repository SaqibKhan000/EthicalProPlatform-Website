import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, courses, enrollments, services, tradingStrategies, lessons, Course, Enrollment, Service, TradingStrategy, Lesson } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Courses queries
export async function getCourses(filters?: { category?: string; level?: string; search?: string }): Promise<Course[]> {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select().from(courses).where(eq(courses.isPublished, true));
  return result;
}

export async function getCourseById(id: number): Promise<Course | undefined> {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(courses).where(eq(courses.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getEnrollmentsByCourseId(courseId: number): Promise<Enrollment[]> {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(enrollments).where(eq(enrollments.courseId, courseId));
}

export async function getUserEnrollments(userId: number): Promise<Enrollment[]> {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(enrollments).where(eq(enrollments.userId, userId));
}

// Services queries
export async function getServices(filters?: { category?: string; search?: string }): Promise<Service[]> {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select().from(services).where(eq(services.isActive, true));
  return result;
}

export async function getServiceById(id: number): Promise<Service | undefined> {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(services).where(eq(services.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Trading Strategies queries
export async function getTradingStrategies(filters?: { category?: string; riskLevel?: string }): Promise<TradingStrategy[]> {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select().from(tradingStrategies).where(eq(tradingStrategies.isPublished, true));
  return result;
}

export async function getTradingStrategyById(id: number): Promise<TradingStrategy | undefined> {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(tradingStrategies).where(eq(tradingStrategies.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Lessons queries
export async function getLessonsByCourseId(courseId: number): Promise<Lesson[]> {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(lessons).where(eq(lessons.courseId, courseId));
}
