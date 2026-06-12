import { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux'

import TodoItem from '@components/TodoItem';
import { fetchAllTodos } from '@/reducers/todoSlice';
import '@components/TodoItemList.css';

class TodoItemList extends Component {
    shouldComponentUpdate(nextProps) {
        return (
            this.props.myTodos !== nextProps.myTodos ||
            this.props.loading !== nextProps.loading ||
            this.props.error !== nextProps.error
        );
    }

    componentDidMount() {
        this.props.fetchAll();
    }

    render() {
        const { myTodos, loading, error } = this.props;

        if (loading) {
            return <div className="loading-box">불러오는 중...</div>;
        }

        if (error) {
            return <div className="error-box">오류 발생: {error}</div>;
        }

        const todoList = myTodos.map(
            ({ id, text, checked }) => (
                <TodoItem
                    id={id}
                    text={text}
                    checked={checked}
                    key={id}
                />
            )
        );
        return (
            <div>
                {todoList}
            </div>
        );
    }
}

TodoItemList.propTypes = {
    myTodos: PropTypes.array,
    loading: PropTypes.bool,
    error: PropTypes.string,
    fetchAll: PropTypes.func
};

export default connect(
    (state) => ({
        myTodos: state.todos,
        loading: state.loading,
        error: state.error,
    }),
    { fetchAll: fetchAllTodos }
)(TodoItemList);