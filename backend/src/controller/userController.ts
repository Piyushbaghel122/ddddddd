
//   "title",
//   "description",
//   "category",
//   "price",
//   "image",
//   "demoVideo",
//   "playlist",
//   "whatYouWillLearn",
//   "batch",
//   "syllabus",
//   "isPublished",
//   "totalLectures",

import type { Request , Response , NextFunction } from "express";

export async function Course( req: Request , res: Response , next: NextFunction){
     try{ 
        const { title , description , category , price , image , demoVideo , playlist , whatYouWillLearn , batch , syllabus , isPublished , totalLectures , enrolledStudents } = req.body;
      
     }catch(err){
        next(err);
     }
}
