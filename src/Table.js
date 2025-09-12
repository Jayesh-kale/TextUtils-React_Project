import React from 'react'

export default function Table(props) {
    return (
        <div className='container' style={{color: props.mode === 'dark' ? 'white' : '#0c3445' }}>
            <h3>Info About Application</h3>
            <table className="table">
                <thead>
                    <tr>
                        <th scope="col">Sr.No</th>
                        <th scope="col">Utility</th>
                        <th scope="col">Respective Discription</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th scope="row mx-4">1.</th>
                        <td>WordCounter</td>
                        <td>Apart from counting words and characters, our online editor can help you to improve word choice and writing style. To check word count, 
                            simply place your cursor into the text box above and start typing. You'll see the number of characters and words increase or decrease 
                            as you type, delete, and edit them. You can also copy and paste text from another program over into the online editor above. WordCounter
                            will help to make sure its word count reaches a specific requirement or stays within a certain limit.</td>

                    </tr>
                    <tr>
                        <th scope="row">2.</th>
                        <td>Convertion to UpperCase</td>
                        <td>In software applications, converting text to uppercase plays a crucial role in enhancing readability and consistency. Whether it’s for 
                            headings, labels, or user input, adhering to proper capitalization ensures a polished user experience. The upper case transformer will 
                            take any text that you have and will generate all the letters into upper case ones. It will essentially make all lower case letters into 
                            CAPITALS (as well as keep upper case letters as upper case letters).

                            To do this, you simply have to select the text that you need changing and pasting into the box above and then select the UPPER CASE tab.</td>
                    </tr>
                    <tr>
                        <th scope="row">3.</th>
                        <td>Convertion to LowerCase</td>
                        <td>If you are wondering how to uncapitalize text, this is exactly what the lower case text converter will allow you to do - it 
                            transforms all the letters in your text into lowercase letters. Simply copy the text that you need generating into lower case and paste 
                            the text into the box above and select the ‘lower case’ tab.When you convert text to lowercase, you ensure that the text is consistent 
                            and easier to process. </td>

                    </tr>
                </tbody>
            </table>
        </div>
    )
}
