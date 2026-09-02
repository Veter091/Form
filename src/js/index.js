document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.wrapper')


    const info = {} 



    // Добавления обработчика события: сохранение данных
    form.addEventListener('change', (e) => {
        // if (e.target.id === 'username') {
        //     info.firstName= e.target.value
        // }

        // if (e.target.id === 'lastname') {
        //     info.lastName = e.target.value
        // }

        // if (e.target.id === 'email') {
        //     info.email = e.target.value
        // }

        // if (e.target.type === 'radio') {
        //     if (e.target.value === 'general') {
        //         info.queryType = 1
        //     }
        //     if (e.target.value === 'support') {
        //         info.queryType = 2
        //     }
        // }

        // if (e.target.id === 'message') {
        //     info.message = e.target.value
        // }


        // if (e.target.id === 'agree') {
        //     info.consent = e.target.checked
        // }




        const {id, value, type, checked} = e.target

        if (type === 'radio') {
            info.queryType = value === 'general' ? 1 : 2
        }
        
        else if (id === 'agree') {
            info.consent = checked
        }

        else if (id) {
            const keyMap = {
                username: 'firstName',
                lastname: 'lastName',
                email: 'email', 
                message: 'message',
            }
            
            if (keyMap[id]) {
                info[keyMap[id]] = value
            }
        }


    })


    // Добавление обработчика события на submit: вывод объекта в консоль
    form.addEventListener('submit', (e) => {
        e.preventDefault()


        let valid = true


        // Добавление валидации для полей ввода
        const fields = form.querySelectorAll('input, textarea')
        fields.forEach((elem) => {



            // Удаление старых ошибок
            const oldErrors = elem.parentElement.querySelectorAll('.error')
            for (let err of oldErrors) {
                err.remove()
            }
            
            
            if (elem.type === 'radio' || elem.type === 'checkbox') return




            const value = elem.value.trim()

            // Проверка на пустые поля
            if (value === '') {
                valid = false
                return
            }
            
            
            const conditionLength = value.length >= 5 && value.length <= 30



            if (elem.type === 'email') {
                if (conditionLength && elem.checkValidity()) {
                    return
                }
                else {
                    valid = false
                    elem.insertAdjacentHTML('afterend', `<span class="error">Ошибка: неправильная валидация</span>`)
                    return
                }
            }



            if (conditionLength && !/[@#$%&*()_+=]/.test(value)) {
                return 
            }
            else {
                valid = false
                elem.insertAdjacentHTML('afterend', `<span class="error">Ошибка: неправильная валидация</span>`)
                return
            }
        })


        if (valid) {
            console.log(info)
        }
      
        
    })



})