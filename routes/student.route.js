const express = require('express')
const router = express.Router()
const db = require('../db/db')

router.get('/', (req, res) => {

    const sql = "SELECT * FROM students"

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).send({
                message: 'Database error',
                error: err
            })
        }

        res.send({
            message: 'students found',
            data: result
        })
    })

})

router.get('/:id', (req, res) => {

    const id = req.params.id
    const sql = "SELECT * FROM students WHERE id = ?"

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).send({
                message: 'Database error',
                error: err
            })
        }

        if (result.length === 0) {
            return res.status(404).send({
                message: 'student not found'
            })
        }

        res.send({
            message: 'student found',
            data: result[0]
        })
    })

})

router.post('/', (req, res) => {

    const { name, class_room, major } = req.body

    const sql = "INSERT INTO students (name, class_room, major) VALUES (?, ?, ?)"

    db.query(sql, [name, class_room, major], (err, result) => {

        if (err) {
            return res.status(500).send({
                message: 'Database error',
                error: err
            })
        }

        res.status(201).send({
            message: 'student created',
            data: {
                id: result.insertId,
                name,
                class_room,
                major
            }
        })

    })

})

router.put('/:id', (req, res) => {

    const id = req.params.id
    const { name, class_room, major } = req.body

    const sql = "UPDATE students SET name=?, class_room=?, major=? WHERE id=?"

    db.query(sql, [name, class_room, major, id], (err, result) => {

        if (err) {
            return res.status(500).send({
                message: 'Database error',
                error: err
            })
        }

        res.send({
            message: 'student updated'
        })

    })

})
/
router.delete('/:id', (req, res) => {

    const id = req.params.id

    const sql = "DELETE FROM students WHERE id=?"

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).send({
                message: 'Database error',
                error: err
            })
        }

        res.send({
            message: 'student deleted'
        })

    })

})

module.exports = router