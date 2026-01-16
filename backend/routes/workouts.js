const express= require('express');
const router= express.Router();
const {
    createWorkout,
    getWorkouts,
    getWorkout,
    deleteWorkout,
    updateWorkout

}=require('../controllers/workoutController')

const requireAuth= require('../middleware/requireAuth')

//require auth for all workout routes   
router.use(requireAuth);


//Get all workouts
router.get('/', getWorkouts);

//Get  a single workout
router.get('/:id', getWorkout);

//POST  A NEW WORKOUT
router.post('/', createWorkout);

//DELETE WORKOUT
router.delete('/:id',deleteWorkout);

//Update a workout
router.patch('/:id',updateWorkout);

module.exports=router;
